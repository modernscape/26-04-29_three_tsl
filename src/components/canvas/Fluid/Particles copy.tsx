'use client'

import { PointMaterial } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

export default function Particles() {
  const mesh = useRef<THREE.Points>(null!)

  const count = 10000

  const positions = useMemo(() => {
    const arr = new Float32Array(100000 * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      arr[i3 + 0] = (Math.random() - 0.5) * 5
      arr[i3 + 1] = (Math.random() - 0.5) * 5
      arr[i3 + 2] = (Math.random() - 0.5) * 5
    }
    return arr
  }, [])

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>

      <pointsMaterial size={0.02} color="#e32865" />
    </points>
  )
}
