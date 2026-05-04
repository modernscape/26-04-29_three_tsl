"use client";

import { useMemo } from "react";
import fluidMaterial from "@/shaders/fluidCompute";

export default function Particles() {
  const count = 10000;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 0.5;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    return arr;
  }, []);

  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = 0;
      arr[i * 3 + 1] = Math.random() * 0.02;
      arr[i * 3 + 2] = 0;
    }
    return arr;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-velocity" args={[velocities, 3]} />
      </bufferGeometry>

      <primitive object={fluidMaterial} />
    </points>
  );
}
