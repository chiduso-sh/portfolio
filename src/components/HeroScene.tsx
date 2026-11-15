"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

function Shape({ color }: { color: string }) {
  const mesh = useRef<Mesh>(null);

  useFrame(({ pointer }, delta) => {
    const shape = mesh.current;
    if (!shape) return;
    shape.rotation.y += delta * 0.15;
    // Ease toward the cursor so the tilt trails it instead of snapping.
    shape.rotation.x += (pointer.y * 0.4 - shape.rotation.x) * 0.05;
    shape.rotation.z += (-pointer.x * 0.4 - shape.rotation.z) * 0.05;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshBasicMaterial color={color} wireframe />
    </mesh>
  );
}

export default function HeroScene() {
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();

  return (
    <Canvas
      aria-hidden
      camera={{ position: [0, 0, 4.5] }}
      dpr={[1, 2]}
      eventSource={document.body}
      eventPrefix="client"
    >
      <Shape color={accent} />
    </Canvas>
  );
}
