'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Link from 'next/link';
import { ArrowDown, ShieldCheck, Sparkles, Award, ShoppingBag } from 'lucide-react';
import {
  createColgatePackTexture,
  createKiranaSignTexture,
  createWallTexture,
  createWoodTexture,
  ColgateVariant,
} from './kiranaTextures';
import {
  create3DBiscuitPack,
  create3DChipsPacket,
  create3DSuperRakshakTin,
  create3DToffeeJar,
  loadCroppedHeroTinTexture,
  loadPhotoTexture,
} from './kiranaMeshes';

gsap.registerPlugin(ScrollTrigger);

interface KiranaExperienceProps {
  onSceneReady?: () => void;
}

export function KiranaExperience({ onSceneReady }: KiranaExperienceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeAct, setActiveAct] = useState<'outside' | 'inside' | 'shelf' | 'hero'>('outside');

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const rafLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafLenis);
    gsap.ticker.lagSmoothing(0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#18100a');
    scene.fog = new THREE.FogExp2('#1b120b', 0.042);

    const isMobile = window.innerWidth < 768;
    const camera = new THREE.PerspectiveCamera(
      isMobile ? 58 : 48,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    camera.position.set(0, 1.7, 10.5);
    camera.lookAt(0, 1.8, 0);

    // Lighting
    const ambientLight = new THREE.AmbientLight('#ffd7a8', 0.58);
    scene.add(ambientLight);

    const streetLamp = new THREE.PointLight('#ffaa4c', 26, 22, 1.6);
    streetLamp.position.set(-3.2, 4.4, 7.2);
    streetLamp.castShadow = true;
    scene.add(streetLamp);

    const interiorBulb = new THREE.PointLight('#ffbe6b', 30, 18, 1.5);
    interiorBulb.position.set(0, 3.35, -1.6);
    interiorBulb.castShadow = true;
    scene.add(interiorBulb);

    const shelfWarmLight = new THREE.PointLight('#ffd299', 15, 10, 1.7);
    shelfWarmLight.position.set(1.6, 2.6, -3.2);
    scene.add(shelfWarmLight);

    const heroSpotlight = new THREE.SpotLight('#ffffff', 0, 10, Math.PI / 5, 0.45, 1.2);
    heroSpotlight.position.set(2.3, 2.5, -3.3);
    scene.add(heroSpotlight);
    scene.add(heroSpotlight.target);

    // Textures (Architecture + Real Downloaded Kirana Photos + Hero Image)
    const woodTex = createWoodTexture('#5c3a21', '#38200f');
    const darkWoodTex = createWoodTexture('#3f2614', '#261509');
    const wallTex = createWallTexture();
    const signTex = createKiranaSignTexture();

    const chipsTex = loadPhotoTexture('/images/kirana/chips.jpg');
    const biscuitsTex = loadPhotoTexture('/images/kirana/biscuits.jpg');
    const toffeeTex = loadPhotoTexture('/images/kirana/toffee-jar.jpg');
    const namkeenTex = loadPhotoTexture('/images/kirana/namkeen.jpg');
    const heroTinTex = loadCroppedHeroTinTexture('/images/colgate-super-rakshak.jpg');

    const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.82 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ map: darkWoodTex, roughness: 0.78 });
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.92 });
    const streetMat = new THREE.MeshStandardMaterial({ color: '#242120', roughness: 0.95 });
    const floorMat = new THREE.MeshStandardMaterial({ color: '#473629', roughness: 0.88 });

    // Street & Architecture
    const street = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), streetMat);
    street.rotation.x = -Math.PI / 2;
    street.receiveShadow = true;
    scene.add(street);

    const porch = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.25, 10), floorMat);
    porch.position.set(0, 0.125, -2.5);
    porch.receiveShadow = true;
    scene.add(porch);

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 4.4), wallMat);
    backWall.position.set(0, 2.2, -7.2);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 4.4), wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-4.1, 2.2, -2.5);
    leftWall.receiveShadow = true;
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 4.4), wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(4.1, 2.2, -2.5);
    rightWall.receiveShadow = true;
    scene.add(rightWall);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 9.4), darkWoodMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 4.2, -2.5);
    scene.add(ceiling);

    // Storefront Facade & Signboard
    const leftFacade = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.2, 0.35), wallMat);
    leftFacade.position.set(-3.0, 2.1, 2.2);
    leftFacade.castShadow = true;
    scene.add(leftFacade);

    const rightFacade = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.2, 0.35), wallMat);
    rightFacade.position.set(3.0, 2.1, 2.2);
    rightFacade.castShadow = true;
    scene.add(rightFacade);

    const topFacade = new THREE.Mesh(new THREE.BoxGeometry(8.4, 1.3, 0.38), wallMat);
    topFacade.position.set(0, 3.65, 2.2);
    scene.add(topFacade);

    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 1.15, 0.12),
      new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.65 })
    );
    signBoard.position.set(0, 3.65, 2.45);
    signBoard.castShadow = true;
    scene.add(signBoard);

    const awning = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.08, 1.5),
      new THREE.MeshStandardMaterial({ color: '#1b4332', roughness: 0.6, metalness: 0.35 })
    );
    awning.position.set(0, 2.95, 2.95);
    awning.rotation.x = 0.25;
    awning.castShadow = true;
    scene.add(awning);

    // Opening Wooden Doors
    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-1.9, 0.25, 2.2);
    const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(1.88, 2.75, 0.1), darkWoodMat);
    leftDoor.position.set(0.94, 1.375, 0);
    leftDoor.castShadow = true;
    leftDoorPivot.add(leftDoor);
    scene.add(leftDoorPivot);

    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(1.9, 0.25, 2.2);
    const rightDoor = new THREE.Mesh(new THREE.BoxGeometry(1.88, 2.75, 0.1), darkWoodMat);
    rightDoor.position.set(-0.94, 1.375, 0);
    rightDoor.castShadow = true;
    rightDoorPivot.add(rightDoor);
    scene.add(rightDoorPivot);

    // Hanging 3D Chips & Namkeen Strips at the Kirana Entrance
    const hangingStrips: THREE.Group[] = [];
    for (let s = 0; s < 4; s++) {
      const strip = new THREE.Group();
      strip.position.set(-1.85 + s * 1.22, 2.76, 2.55);
      const tex = s % 2 === 0 ? chipsTex : namkeenTex;
      for (let p = 0; p < 3; p++) {
        const bag = create3DChipsPacket(tex);
        bag.scale.setScalar(0.55);
        bag.position.y = -0.22 - p * 0.28;
        strip.add(bag);
      }
      hangingStrips.push(strip);
      scene.add(strip);
    }

    // Wooden Counter + Sculpted 3D Glass Toffee Jars
    const counter = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.05, 0.9), woodMat);
    counter.position.set(-1.4, 0.77, -1.5);
    counter.castShadow = true;
    counter.receiveShadow = true;
    scene.add(counter);

    for (let j = 0; j < 3; j++) {
      const toffeeJar = create3DToffeeJar(toffeeTex);
      toffeeJar.position.set(-2.25 + j * 0.48, 1.49, -1.42);
      toffeeJar.rotation.y = j * 0.4;
      scene.add(toffeeJar);
    }

    // Left Wall: Sculpted 3D Chips, Biscuits & Namkeen Shelves
    const leftShelfGroup = new THREE.Group();
    leftShelfGroup.position.set(-3.75, 0, -2.5);
    for (let row = 0; row < 4; row++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.06, 5.8), woodMat);
      plank.position.set(0, 0.8 + row * 0.68, 0);
      leftShelfGroup.add(plank);
    }

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 7; col++) {
        let item: THREE.Object3D;
        if (row === 0 || row === 2) {
          item = create3DBiscuitPack(biscuitsTex);
          item.rotation.y = Math.PI / 2;
        } else if (row === 1) {
          item = create3DChipsPacket(chipsTex);
          item.rotation.y = Math.PI / 2;
        } else {
          item = create3DChipsPacket(namkeenTex);
          item.rotation.y = Math.PI / 2;
        }
        item.position.set(0.06, 1.03 + row * 0.68, -2.1 + col * 0.7);
        leftShelfGroup.add(item);
      }
    }
    scene.add(leftShelfGroup);

    // Oral-Care Section — The Colgate Shelf
    const colgateRackGroup = new THREE.Group();
    colgateRackGroup.position.set(2.4, 0, -4.4);
    colgateRackGroup.rotation.y = -0.35;

    const rackBack = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.7, 0.08), darkWoodMat);
    rackBack.position.set(0, 1.65, -0.25);
    colgateRackGroup.add(rackBack);

    for (let r = 0; r < 3; r++) {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.06, 0.46), woodMat);
      shelf.position.set(0, 1.05 + r * 0.62, -0.02);
      shelf.receiveShadow = true;
      colgateRackGroup.add(shelf);
    }

    const variants: ColgateVariant[] = ['strong-teeth', 'maxfresh', 'vedshakti', 'active-salt'];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        if (row === 1 && col === 1) continue;
        const v = variants[(row * 4 + col) % variants.length];
        const frontTex = createColgatePackTexture(v, 'front');
        const sideTex = createColgatePackTexture(v, 'side');
        const mats = [
          new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.42 }),
          new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.42 }),
          new THREE.MeshStandardMaterial({ color: '#d91e2a', roughness: 0.45 }),
          new THREE.MeshStandardMaterial({ color: '#d91e2a', roughness: 0.45 }),
          new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.35 }),
          new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.45 }),
        ];
        const carton = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.2, 0.16), mats);
        carton.position.set(-0.92 + col * 0.61, 1.18 + row * 0.62, 0.04);
        carton.rotation.y = (col - 1.5) * 0.03;
        carton.castShadow = true;
        colgateRackGroup.add(carton);
      }
    }

    // HERO PRODUCT: 3D Colgate Super Rakshak Toothpowder Tin from User's Uploaded Photo
    const heroBackTex = createColgatePackTexture('power-dant-raksh', 'back');
    const heroTin = create3DSuperRakshakTin(heroTinTex, heroBackTex);
    heroTin.position.set(-0.31, 1.92, 0.08);
    colgateRackGroup.add(heroTin);
    scene.add(colgateRackGroup);

    const heroWorldPos = new THREE.Vector3();
    heroTin.getWorldPosition(heroWorldPos);
    heroSpotlight.target.position.copy(heroWorldPos);

    // GSAP ScrollTrigger Camera Choreography
    const animState = {
      doorOpen: 0,
      camX: 0,
      camY: 1.7,
      camZ: 10.5,
      lookX: 0,
      lookY: 1.85,
      lookZ: 0,
      heroIntensity: 0,
      ambientIntensity: 0.58,
      fogDensity: 0.042,
      heroScale: 1,
      heroRotY: 0,
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);
          if (p < 0.22) setActiveAct('outside');
          else if (p < 0.56) setActiveAct('inside');
          else if (p < 0.8) setActiveAct('shelf');
          else setActiveAct('hero');
        },
      },
    });

    tl.to(
      animState,
      {
        doorOpen: 1,
        camX: 0,
        camY: 1.72,
        camZ: 4.1,
        lookX: 0,
        lookY: 1.65,
        lookZ: -2.0,
        duration: 0.25,
        ease: 'power1.inOut',
      },
      0
    )
      .to(
        animState,
        {
          camX: -0.35,
          camY: 1.68,
          camZ: -0.9,
          lookX: -1.4,
          lookY: 1.45,
          lookZ: -2.4,
          duration: 0.28,
          ease: 'sine.inOut',
        },
        0.25
      )
      .to(
        animState,
        {
          camX: 0.95,
          camY: 1.8,
          camZ: -2.6,
          lookX: 2.0,
          lookY: 1.84,
          lookZ: -4.2,
          heroIntensity: 20,
          duration: 0.25,
          ease: 'power2.inOut',
        },
        0.53
      )
      .to(
        animState,
        {
          camX: 1.82,
          camY: 1.92,
          camZ: -3.4,
          lookX: heroWorldPos.x,
          lookY: heroWorldPos.y,
          lookZ: heroWorldPos.z,
          heroIntensity: 52,
          ambientIntensity: 0.24,
          fogDensity: 0.085,
          heroScale: 1.24,
          heroRotY: 0.12,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.78
      );

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      hangingStrips.forEach((strip, idx) => {
        strip.rotation.z = Math.sin(elapsed * 1.4 + idx * 0.8) * 0.05;
      });

      leftDoorPivot.rotation.y = -animState.doorOpen * (Math.PI * 0.56);
      rightDoorPivot.rotation.y = animState.doorOpen * (Math.PI * 0.56);

      const walkBob = Math.sin(elapsed * 2.2) * 0.012;
      camera.position.set(animState.camX, animState.camY + walkBob, animState.camZ);
      camera.lookAt(animState.lookX, animState.lookY, animState.lookZ);

      heroSpotlight.intensity = animState.heroIntensity;
      ambientLight.intensity = animState.ambientIntensity;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.density = animState.fogDensity;
      }

      heroTin.scale.setScalar(animState.heroScale);
      heroTin.rotation.y = animState.heroRotY + Math.sin(elapsed * 1.1) * 0.04;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();
    onSceneReady?.();

    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      camera.fov = mobile ? 58 : 48;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(rafLenis);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      lenis.destroy();
      renderer.dispose();
    };
  }, [onSceneReady]);

  const scrollToProductSection = () => {
    const el = document.getElementById('our-product');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[520vh] w-full bg-[#18100a] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="block h-full w-full" />

        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            background:
              activeAct === 'hero'
                ? 'radial-gradient(circle at 55% 48%, transparent 18%, rgba(16,8,8,0.78) 72%)'
                : 'radial-gradient(circle at 50% 50%, transparent 45%, rgba(12,7,4,0.55) 100%)',
          }}
        />

        {/* Act 1: Outside */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-14 z-10 mx-auto max-w-3xl px-6 text-center transition-all duration-700 ${
            activeAct === 'outside' ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <span className="mb-3 inline-block rounded-full border border-amber-300/30 bg-black/45 px-4 py-1 text-xs font-medium tracking-[0.2em] text-amber-200 uppercase backdrop-blur-md">
            Sharma Kirana Store • Est. 1978
          </span>
          <h1 className="font-serif text-3xl leading-tight font-semibold text-amber-50 drop-shadow-lg sm:text-5xl">
            &ldquo;Some things never change. Some traditions stay forever.&rdquo;
          </h1>
          <div className="mt-6 flex flex-col items-center gap-2 text-amber-100/85">
            <span className="text-xs font-medium tracking-[0.22em] uppercase">
              Scroll to explore
            </span>
            <ArrowDown className="h-4 w-4 animate-bounce text-amber-300" />
          </div>
        </div>

        {/* Act 2: Inside */}
        <div
          className={`pointer-events-none absolute bottom-14 left-6 z-10 max-w-md transition-all duration-700 sm:left-12 ${
            activeAct === 'inside' ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="rounded-2xl border border-amber-200/20 bg-black/55 p-5 backdrop-blur-md">
            <p className="text-xs font-semibold tracking-[0.18em] text-amber-300 uppercase">
              Inside the Neighbourhood Store
            </p>
            <p className="mt-2 font-serif text-xl leading-snug text-amber-50">
              Glass toffee jars on the counter, biscuit &amp; chips shelves, hanging packets—every
              aisle holds a familiar memory.
            </p>
          </div>
        </div>

        {/* Act 3: Oral-Care Shelf */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-24 z-10 mx-auto max-w-2xl px-6 text-center transition-all duration-700 ${
            activeAct === 'shelf' ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="inline-block rounded-2xl border border-white/15 bg-black/55 px-6 py-4 backdrop-blur-md">
            <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">
              The Oral-Care Shelf
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-white sm:text-3xl">
              &ldquo;Among everyday essentials, one trusted choice stands out.&rdquo;
            </h2>
          </div>
        </div>

        {/* Act 4: Hero Reveal */}
        <div
          className={`absolute inset-y-0 left-0 z-20 flex items-center px-6 transition-all duration-700 sm:px-12 lg:px-20 ${
            activeAct === 'hero'
              ? 'pointer-events-auto translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-8 opacity-0'
          }`}
        >
          <div className="max-w-lg rounded-3xl border border-white/15 bg-black/70 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E11D2E] px-3.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Colgate Toothpowder
            </div>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Colgate Super Rakshak
            </h2>
            <p className="mt-2 text-lg font-medium text-amber-200">
              Traditional strength. Everyday confidence.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
              Enriched with Calcium + Minerals in the iconic red-and-white tin for stronger,
              healthier teeth every day.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 text-xs text-zinc-100">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
                <ShieldCheck className="h-4 w-4 text-red-400" />
                Calcium + Minerals
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
                <Award className="h-4 w-4 text-amber-300" />
                100% Vegetarian
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToProductSection}
                className="rounded-full bg-[#E11D2E] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition hover:bg-[#c81625]"
              >
                Explore Product
              </button>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-zinc-900"
              >
                <ShoppingBag className="h-4 w-4" />
                Shop Now
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Progress + Skip */}
        <div className="absolute right-5 bottom-6 z-20 flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 text-xs text-zinc-200 backdrop-blur-md sm:flex">
            <span>Story</span>
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full bg-[#E11D2E] transition-all duration-150"
                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={scrollToProductSection}
            className="rounded-full border border-white/20 bg-black/55 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white hover:text-zinc-900"
          >
            Skip to Product ↓
          </button>
        </div>
      </div>
    </section>
  );
}
