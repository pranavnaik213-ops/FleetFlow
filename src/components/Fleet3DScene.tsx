'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Fleet3DScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 340;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 4.4, 8.6);
    camera.lookAt(0, 0, 0);

    // Lighting aligned with FleetFlow dark graphite + amber + cyan palette
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.9);
    scene.add(ambientLight);

    const amberLight = new THREE.PointLight(0xf59e0b, 18, 25);
    amberLight.position.set(-4, 5, 4);
    scene.add(amberLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 14, 25);
    cyanLight.position.set(4, 4, -3);
    scene.add(cyanLight);

    // Root group for scroll + pointer choreography
    const networkGroup = new THREE.Group();
    networkGroup.rotation.y = -0.35;
    scene.add(networkGroup);

    // Ground logistics grid
    const grid = new THREE.GridHelper(12, 16, 0x334155, 0x1e293b);
    grid.position.y = -0.6;
    networkGroup.add(grid);

    const disposables: Array<{ dispose: () => void }> = [];

    // Hub nodes (Chicago, Dallas, New York, Seattle, Atlanta)
    const hubCoords: Array<[number, number, number, number]> = [
      [-3.4, -0.3, 1.4, 0xf59e0b],
      [-0.8, -0.3, -1.8, 0x22d3ee],
      [2.8, -0.3, -0.9, 0xf59e0b],
      [3.2, -0.3, 2.2, 0x22d3ee],
      [0.2, -0.3, 2.4, 0xf59e0b]
    ];

    const hubGeo = new THREE.BoxGeometry(0.42, 0.6, 0.42);
    const beaconGeo = new THREE.SphereGeometry(0.11, 16, 16);
    disposables.push(hubGeo, beaconGeo);

    hubCoords.forEach(([x, y, z, color]) => {
      const hubMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.5,
        roughness: 0.35
      });
      const beaconMat = new THREE.MeshBasicMaterial({ color });
      disposables.push(hubMat, beaconMat);

      const hub = new THREE.Mesh(hubGeo, hubMat);
      hub.position.set(x, y, z);
      networkGroup.add(hub);

      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(x, y + 0.45, z);
      networkGroup.add(beacon);
    });

    // Curved 3D freight corridors
    const routeSpecs: Array<{ points: THREE.Vector3[]; color: number; speed: number; offset: number }> = [
      {
        points: [
          new THREE.Vector3(-3.4, 0.0, 1.4),
          new THREE.Vector3(-2.1, 1.4, -0.2),
          new THREE.Vector3(-0.8, 0.0, -1.8)
        ],
        color: 0xf59e0b,
        speed: 0.22,
        offset: 0.0
      },
      {
        points: [
          new THREE.Vector3(-0.8, 0.0, -1.8),
          new THREE.Vector3(1.0, 1.65, -1.5),
          new THREE.Vector3(2.8, 0.0, -0.9)
        ],
        color: 0x22d3ee,
        speed: 0.18,
        offset: 0.35
      },
      {
        points: [
          new THREE.Vector3(2.8, 0.0, -0.9),
          new THREE.Vector3(3.1, 1.25, 0.7),
          new THREE.Vector3(3.2, 0.0, 2.2)
        ],
        color: 0xf59e0b,
        speed: 0.25,
        offset: 0.65
      },
      {
        points: [
          new THREE.Vector3(-3.4, 0.0, 1.4),
          new THREE.Vector3(-1.4, 1.5, 2.5),
          new THREE.Vector3(0.2, 0.0, 2.4),
          new THREE.Vector3(3.2, 0.0, 2.2)
        ],
        color: 0x22d3ee,
        speed: 0.15,
        offset: 0.2
      }
    ];

    const packetGeo = new THREE.OctahedronGeometry(0.16, 0);
    disposables.push(packetGeo);

    const activePackets: Array<{
      mesh: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      speed: number;
      offset: number;
    }> = [];

    routeSpecs.forEach((spec) => {
      const curve = new THREE.CatmullRomCurve3(spec.points);
      const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.032, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.55
      });
      const packetMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.7,
        roughness: 0.2
      });
      disposables.push(tubeGeo, tubeMat, packetMat);

      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      networkGroup.add(tube);

      const packet = new THREE.Mesh(packetGeo, packetMat);
      packet.position.copy(curve.getPointAt(spec.offset));
      networkGroup.add(packet);

      activePackets.push({ mesh: packet, curve, speed: spec.speed, offset: spec.offset });
    });

    // Pointer parallax target
    let targetTiltX = 0;
    let targetTiltY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetTiltY = nx * 0.18;
      targetTiltX = ny * 0.1;
    };
    container.addEventListener('pointermove', handlePointerMove, { passive: true });

    // GSAP ScrollTrigger camera & network rotation scrubbed by scroll
    const scrollCtx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.to(networkGroup.rotation, {
          y: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8
          }
        });

        gsap.to(camera.position, {
          y: 5.4,
          z: 7.4,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8
          }
        });
      }
    }, container);

    // ResizeObserver for crisp responsive rendering
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Render loop (static single frame under reduced motion)
    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        activePackets.forEach((p) => {
          const t = (elapsed * p.speed + p.offset) % 1;
          p.mesh.position.copy(p.curve.getPointAt(t));
          p.mesh.rotation.y = elapsed * 1.4;
        });

        networkGroup.rotation.x += (targetTiltX - networkGroup.rotation.x) * 0.05;
        networkGroup.position.x += (targetTiltY - networkGroup.position.x) * 0.05;
      }

      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      scrollCtx.revert();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="w-full h-full min-h-[280px] rounded-xl bg-slate-950 border border-white/[0.08] flex items-center justify-center p-6 text-center">
        <p className="text-xs text-slate-400">
          3D Route Network Preview (WebGL unavailable in this browser)
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D freight route network visualization"
      className="relative w-full h-[280px] sm:h-[340px] rounded-xl bg-slate-950/70 border border-white/[0.08] overflow-hidden"
    >
      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-3 text-[11px] font-mono text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-white/[0.06]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          Freight Hubs
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Active Corridors
        </span>
      </div>
    </div>
  );
};
