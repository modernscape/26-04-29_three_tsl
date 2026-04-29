'use client'

import { Canvas } from '@react-three/fiber'
import Particles from './Fluid/Particles'

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <Particles />
    </Canvas>
  )
}
