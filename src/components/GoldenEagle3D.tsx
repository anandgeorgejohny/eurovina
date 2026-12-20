"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { assetPath } from "@/lib/site";

interface EagleReliefProps {
  scrollProgress: number;
  onFirstRender: () => void;
}

function EagleReliefMesh({ scrollProgress, onFirstRender }: EagleReliefProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);
  const renderedRef = useRef(false);
  const postTextureFramesRef = useRef(0);
  const [textures, setTextures] = useState<{
    color: THREE.Texture;
    height: THREE.Texture;
  } | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    Promise.all([
      loader.loadAsync(assetPath("/images/brand/eagle-only.png")),
      loader.loadAsync(assetPath("/images/brand/eagle-heightmap.png")),
    ])
      .then(([color, height]) => {
        if (!active) {
          color.dispose();
          height.dispose();
          return;
        }
        color.colorSpace = THREE.SRGBColorSpace;
        color.anisotropy = 4;
        height.anisotropy = 4;
        color.needsUpdate = true;
        height.needsUpdate = true;
        postTextureFramesRef.current = 0;
        setTextures({ color, height });
      })
      .catch(() => {
        // Keep static golden eagle fallback visible if texture load fails
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      textures?.color.dispose();
      textures?.height.dispose();
    };
  }, [textures]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Wait 3 rendered frames after textures mount so shader compilation & GPU upload
    // complete before fading out the crisp static eagle underneath.
    if (textures && !renderedRef.current) {
      postTextureFramesRef.current += 1;
      if (postTextureFramesRef.current >= 3) {
        renderedRef.current = true;
        onFirstRender();
      }
    }

    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.22 - 0.1 + scrollProgress * 0.36;
      const targetRotX = -state.pointer.y * 0.11 + 0.03 - scrollProgress * 0.12;
      const targetY = Math.sin(t * 0.72) * 0.035 + scrollProgress * 0.14;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 3
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        dt * 3
      );
    }

    if (sweepLightRef.current) {
      sweepLightRef.current.position.x = Math.sin(t * 0.5) * 3.2;
      sweepLightRef.current.position.y = Math.cos(t * 0.35) * 1.1 + 0.7;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Subtle architectural compass rings */}
      <mesh position={[0, 0, -0.28]} rotation={[0.08, -0.14, 0]}>
        <torusGeometry args={[1.48, 0.01, 10, 80]} />
        <meshStandardMaterial
          color="#C9A45C"
          metalness={0.75}
          roughness={0.3}
          emissive="#C9A45C"
          emissiveIntensity={0.25}
          transparent
          opacity={0.55}
        />
      </mesh>

      <mesh position={[0, 0, -0.18]} rotation={[0.05, -0.08, 0.65]}>
        <torusGeometry args={[1.24, 0.006, 8, 64, Math.PI * 1.4]} />
        <meshStandardMaterial
          color="#061747"
          metalness={0.35}
          roughness={0.55}
          transparent
          opacity={0.25}
        />
      </mesh>

      {textures && (
        <>
          {/* Soft dimensional shadow silhouette */}
          <mesh position={[0.04, -0.04, -0.12]} scale={[2.38, 2.38, 1]}>
            <planeGeometry args={[1, 1, 1, 1]} />
            <meshBasicMaterial
              map={textures.color}
              color="#061747"
              transparent
              alphaTest={0.2}
              opacity={0.14}
              depthWrite={false}
            />
          </mesh>

          {/* Sculpted 3D Golden Eagle relief derived directly from the brand mark */}
          <mesh scale={[2.42, 2.42, 1]}>
            <planeGeometry args={[1, 1, 48, 48]} />
            <meshStandardMaterial
              map={textures.color}
              displacementMap={textures.height}
              displacementScale={0.24}
              bumpMap={textures.height}
              bumpScale={0.04}
              color="#FFFFFF"
              emissive="#B88E3C"
              emissiveIntensity={0.18}
              metalness={0.35}
              roughness={0.32}
              alphaTest={0.15}
              transparent
              side={THREE.DoubleSide}
            />
          </mesh>
        </>
      )}

      {/* Moving champagne architectural rim light */}
      <pointLight
        ref={sweepLightRef}
        position={[2.2, 1.2, 2.6]}
        intensity={10}
        distance={9}
        decay={2}
        color="#FFF0C9"
      />
    </group>
  );
}

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function GoldenEagle3D({
  scrollProgress = 0,
}: {
  scrollProgress?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [enableWebGL, setEnableWebGL] = useState(false);
  const [inView, setInView] = useState(true);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.innerWidth < 768;
    if (!reduced && !narrow) {
      try {
        const probe = document.createElement("canvas");
        const gl = probe.getContext("webgl2") || probe.getContext("webgl");
        if (gl) setEnableWebGL(true);
      } catch {
        setEnableWebGL(false);
      }
    }
  }, []);

  // Always attached to persistent outer wrapper so offscreen throttling stays reliable
  useEffect(() => {
    const node = containerRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const staticEagle = (
    <div className="relative flex h-full w-full items-center justify-center py-2">
      <div
        aria-hidden="true"
        className="absolute aspect-square h-[88%] max-h-[260px] rounded-full border border-champagne-gold/35 sm:max-h-[295px]"
      />
      <div
        aria-hidden="true"
        className="absolute aspect-square h-[72%] max-h-[212px] rounded-full border border-royal-navy/12 sm:max-h-[245px]"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetPath("/images/brand/eagle-only.png")}
        alt="Eurovian Migration golden eagle emblem"
        className="relative z-10 h-full max-h-[215px] w-auto object-contain drop-shadow-[0_20px_32px_rgba(6,23,71,0.16)] sm:max-h-[255px]"
      />
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full"
      aria-label="Golden eagle emblem inspired by the Eurovian Migration logo"
    >
      {/* Always-visible crisp fallback underneath so the hero stage is NEVER blank */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          canvasReady ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {staticEagle}
      </div>

      {enableWebGL && (
        <CanvasErrorBoundary fallback={null}>
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              canvasReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <Canvas
              frameloop={inView ? "always" : "never"}
              camera={{ position: [0, 0, 4.15], fov: 38 }}
              dpr={[1, 1.5]}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: "default",
                preserveDrawingBuffer: true,
              }}
              onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0);
              }}
            >
              <ambientLight intensity={1.35} color="#FFFDF8" />
              <directionalLight position={[4, 5, 5]} intensity={1.9} color="#FFF8E8" />
              <directionalLight position={[-4, -1, 4]} intensity={0.9} color="#E6ECFA" />
              <EagleReliefMesh
                scrollProgress={scrollProgress}
                onFirstRender={() => setCanvasReady(true)}
              />
            </Canvas>
          </div>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
