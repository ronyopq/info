import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { cn } from "@/utils/cn";
import { useTheme, type Mode } from "@/theme/ThemeProvider";

type Input = { drag: number; x: number; y: number };

type Palette = {
  bg: string;
  dots: string;
  inner: string;
  emissive: string;
  shell: string;
  ring1: string;
  ring2: string;
  shardA: string;
  shardB: string;
};

const PALETTES: Record<Mode, Palette> = {
  light: {
    bg: "#ffffff",
    dots: "#a1a1aa",
    inner: "#ffffff",
    emissive: "#e4e4e7",
    shell: "#a1a1aa",
    ring1: "#71717a",
    ring2: "#d4d4d8",
    shardA: "#b4b4bc",
    shardB: "#d4d4d8",
  },
  paper: {
    bg: "#f7f3ea",
    dots: "#a39780",
    inner: "#f7f3ea",
    emissive: "#ddd3bf",
    shell: "#a39780",
    ring1: "#7d725e",
    ring2: "#cbbfa7",
    shardA: "#b8ab92",
    shardB: "#ddd3bf",
  },
  dark: {
    bg: "#0e0e11",
    dots: "#5a5a63",
    inner: "#18181b",
    emissive: "#232327",
    shell: "#71717a",
    ring1: "#a1a1aa",
    ring2: "#3f3f46",
    shardA: "#5a5a63",
    shardB: "#3f3f46",
  },
  midnight: {
    bg: "#070a12",
    dots: "#3b4766",
    inner: "#0f1626",
    emissive: "#18213a",
    shell: "#6b7a9e",
    ring1: "#aab4cc",
    ring2: "#2a3550",
    shardA: "#46557a",
    shardB: "#2a3550",
  },
};

function makeGlowTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.4, "rgba(255,255,255,0.45)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

function SmoothFog({ color }: { color: string }) {
  const { scene } = useThree();
  const target = useMemo(() => new THREE.Color(color), [color]);

  useEffect(() => {
    if (!scene.fog) {
      scene.fog = new THREE.Fog(color, 9, 22);
    }
  }, [scene]);

  useFrame((_, delta) => {
    if (scene.fog) {
      scene.fog.color.lerp(target, Math.min(1, delta * 1.6));
    }
  });

  return null;
}

function Starfield({ count = 720, motion, color }: { count?: number; motion: boolean; color: string }) {
  const pointsRef = useRef<THREE.Points>(null!);
  const matRef = useRef<THREE.PointsMaterial>(null!);
  const texture = useMemo(() => makeGlowTexture(), []);
  const target = useMemo(() => new THREE.Color(color), [color]);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 13;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useEffect(() => {
    if (matRef.current && matRef.current.color.getHexString() === "ffffff") {
      matRef.current.color.set(color);
    }
  }, []);

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.color.lerp(target, Math.min(1, delta * 1.6));
    }
    const p = pointsRef.current;
    if (!p || !motion) return;
    p.rotation.y += delta * 0.009;
    p.rotation.x += delta * 0.0025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        size={0.055}
        map={texture}
        transparent
        opacity={0.65}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function Core({
  input,
  motion,
  offset,
  pal,
}: {
  input: MutableRefObject<Input>;
  motion: boolean;
  offset: number;
  pal: Palette;
}) {
  const group = useRef<THREE.Group>(null!);
  const inner = useRef<THREE.Mesh>(null!);
  const shell = useRef<THREE.Mesh>(null!);
  const ring1 = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);

  const innerMat = useRef<THREE.MeshStandardMaterial>(null!);
  const shellMat = useRef<THREE.MeshBasicMaterial>(null!);
  const ring1Mat = useRef<THREE.MeshBasicMaterial>(null!);
  const ring2Mat = useRef<THREE.MeshBasicMaterial>(null!);

  const targets = useMemo(
    () => ({
      inner: new THREE.Color(pal.inner),
      emissive: new THREE.Color(pal.emissive),
      shell: new THREE.Color(pal.shell),
      ring1: new THREE.Color(pal.ring1),
      ring2: new THREE.Color(pal.ring2),
    }),
    [pal]
  );

  useFrame((state, d0) => {
    const rate = Math.min(1, d0 * 1.6);
    if (innerMat.current) {
      innerMat.current.color.lerp(targets.inner, rate);
      innerMat.current.emissive.lerp(targets.emissive, rate);
    }
    if (shellMat.current) shellMat.current.color.lerp(targets.shell, rate);
    if (ring1Mat.current) ring1Mat.current.color.lerp(targets.ring1, rate);
    if (ring2Mat.current) ring2Mat.current.color.lerp(targets.ring2, rate);

    const g = group.current;
    if (!g || !motion) return;

    const t = state.clock.elapsedTime;
    g.rotation.y += d0 * 0.08 + input.current.drag;
    input.current.drag *= 0.94;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, input.current.y * 0.16, 0.025);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -input.current.x * 0.08, 0.025);
    g.position.y = Math.sin(t * 0.4) * 0.08;

    if (inner.current) {
      inner.current.rotation.y = t * 0.18;
      inner.current.rotation.x = t * 0.09;
    }
    if (shell.current) shell.current.rotation.y = -t * 0.12;
    if (ring1.current) {
      ring1.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.35) * 0.14;
      ring1.current.rotation.z = t * 0.16;
    }
    if (ring2.current) {
      ring2.current.rotation.x = Math.PI / 1.8 + Math.cos(t * 0.28) * 0.1;
      ring2.current.rotation.y = t * 0.19;
    }
  });

  return (
    <group ref={group} position={[offset, 0, 0]}>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial
          ref={innerMat}
          emissiveIntensity={0.55}
          flatShading
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial ref={shellMat} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring1}>
        <torusGeometry args={[2.4, 0.009, 8, 120]} />
        <meshBasicMaterial ref={ring1Mat} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[3.0, 0.008, 8, 140]} />
        <meshBasicMaterial ref={ring2Mat} transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

function Shards({ motion, pal }: { motion: boolean; pal: Palette }) {
  const group = useRef<THREE.Group>(null!);
  const matARef = useRef<THREE.MeshBasicMaterial>(null!);
  const matBRef = useRef<THREE.MeshBasicMaterial>(null!);
  const targetA = useMemo(() => new THREE.Color(pal.shardA), [pal.shardA]);
  const targetB = useMemo(() => new THREE.Color(pal.shardB), [pal.shardB]);

  const items = useMemo(
    () =>
      Array.from({ length: 6 }, () => ({
        pos: [
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 5.5,
          (Math.random() - 0.5) * 6 - 1.5,
        ] as [number, number, number],
        rot: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
        speed: 0.12 + Math.random() * 0.25,
        scale: 0.055 + Math.random() * 0.11,
      })),
    []
  );

  useFrame((state, d0) => {
    const rate = Math.min(1, d0 * 1.6);
    if (matARef.current) matARef.current.color.lerp(targetA, rate);
    if (matBRef.current) matBRef.current.color.lerp(targetB, rate);

    const delta = motion ? d0 : 0;
    const g = group.current;
    if (!g || !delta) return;
    const t = state.clock.elapsedTime;
    g.children.forEach((child, i) => {
      const it = items[i];
      child.rotation.x += delta * it.speed;
      child.rotation.y += delta * it.speed * 0.7;
      child.position.y += Math.sin(t + i) * 0.0009;
    });
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh key={i} position={it.pos} rotation={it.rot} scale={it.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            ref={i === 0 ? matARef : i === 1 ? matBRef : undefined}
            color={i % 2 ? pal.shardB : pal.shardA}
            wireframe
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene3D({ className }: { className?: string }) {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const { mode } = useTheme();
  const input = useRef<Input>({ drag: 0, x: 0, y: 0 });
  const dragging = useRef(false);
  const [motion, setMotion] = useState(
    () => typeof window !== "undefined" && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
  const pal = PALETTES[mode];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotion(!preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);
    return () => preference.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (!motion) {
      setInView(false);
      return;
    }
    const element = sceneRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: "120px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [motion]);

  useEffect(() => {
    if (!motion || !inView) return;
    const onMove = (e: PointerEvent) => {
      input.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      input.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [motion, inView]);

  const offset = useMemo(
    () => (typeof window !== "undefined" && window.innerWidth >= 1024 ? 2.3 : 0),
    []
  );
  const starCount = useMemo(
    () => (typeof window !== "undefined" && window.innerWidth < 768 ? 280 : 520),
    []
  );

  // The visual is decorative; omit WebGL entirely for reduced-motion users.
  if (!motion) return null;

  return (
    <div
      ref={sceneRef}
      aria-hidden
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (dragging.current) input.current.drag += e.movementX * 0.004;
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
      className={cn("no-print fade-in touch-pan-y absolute inset-0 cursor-grab active:cursor-grabbing", className)}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.5, 8.5], fov: 55, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={inView ? "always" : "never"}
        style={{ background: "transparent" }}
        fallback={<div className="bg-grid h-full w-full opacity-40" />}
      >
        <SmoothFog color={pal.bg} />
        <ambientLight intensity={1.1} />
        <directionalLight position={[5, 6, 5]} intensity={1.4} />
        <directionalLight position={[-4, -2, -3]} intensity={0.4} />
        <Starfield count={starCount} motion={motion} color={pal.dots} />
        <Core input={input} motion={motion} offset={offset} pal={pal} />
        <Shards motion={motion} pal={pal} />
      </Canvas>
    </div>
  );
}
