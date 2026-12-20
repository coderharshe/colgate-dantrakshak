'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw } from 'lucide-react';
import { PRODUCT_DATA } from '@/data/product';
import { ProductAngle } from '@/types';
import { createColgatePackTexture } from './kiranaTextures';
import { create3DSuperRakshakTin, loadCroppedHeroTinTexture } from './kiranaMeshes';

export function ProductAngleViewer() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const targetRotRef = useRef({ x: 0.08, y: 0 });
  const isDraggingRef = useRef(false);
  const prevPointerRef = useRef({ x: 0, y: 0 });
  const [selectedAngle, setSelectedAngle] = useState<ProductAngle>(PRODUCT_DATA.angles[0]);

  useEffect(() => {
    targetRotRef.current = {
      x: selectedAngle.rotationX,
      y: selectedAngle.rotationY,
    };
  }, [selectedAngle]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 380;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 20);
    camera.position.set(0, 0.18, 1.55);
    camera.lookAt(0, 0.02, 0);

    const ambient = new THREE.AmbientLight('#ffffff', 1.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.9);
    keyLight.position.set(2.5, 3.5, 3.0);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#ffd6d6', 0.9);
    rimLight.position.set(-2.5, 1.5, -2.0);
    scene.add(rimLight);

    const heroTex = loadCroppedHeroTinTexture('/images/colgate-super-rakshak.jpg');
    const backTex = createColgatePackTexture('power-dant-raksh', 'back');
    const tin = create3DSuperRakshakTin(heroTex, backTex);
    tin.scale.setScalar(1.35);
    scene.add(tin);

    let rafId = 0;
    const animate = () => {
      tin.rotation.x += (targetRotRef.current.x - tin.rotation.x) * 0.09;
      tin.rotation.y += (targetRotRef.current.y - tin.rotation.y) * 0.09;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="rounded-3xl border border-zinc-200 bg-gradient-to-b from-zinc-50 to-white p-5 shadow-sm">
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span className="font-semibold tracking-wider text-[#E11D2E] uppercase">
          Interactive 3D Tin View
        </span>
        <span className="inline-flex items-center gap-1">
          <RotateCw className="h-3.5 w-3.5" />
          Drag to inspect
        </span>
      </div>

      <div
        ref={mountRef}
        className="mt-2 h-[300px] w-full cursor-grab active:cursor-grabbing sm:h-[360px]"
        onPointerDown={(e) => {
          isDraggingRef.current = true;
          prevPointerRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!isDraggingRef.current) return;
          const dx = e.clientX - prevPointerRef.current.x;
          const dy = e.clientY - prevPointerRef.current.y;
          targetRotRef.current.y += dx * 0.01;
          targetRotRef.current.x = Math.max(-0.9, Math.min(0.9, targetRotRef.current.x + dy * 0.01));
          prevPointerRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={() => {
          isDraggingRef.current = false;
        }}
        onPointerLeave={() => {
          isDraggingRef.current = false;
        }}
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {PRODUCT_DATA.angles.map((angle) => {
          const active = angle.id === selectedAngle.id;
          return (
            <button
              key={angle.id}
              type="button"
              onClick={() => setSelectedAngle(angle)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-[#E11D2E] text-white shadow-sm'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:border-red-300 hover:text-[#E11D2E]'
              }`}
            >
              {angle.label}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-zinc-500">{selectedAngle.caption}</p>
    </div>
  );
}
