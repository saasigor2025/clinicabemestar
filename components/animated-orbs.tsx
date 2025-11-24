"use client"

import { Canvas } from "@react-three/fiber"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

function RotatingOrb() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshPhongMaterial color="#D4A857" emissive="#9B8B7E" shininess={100} />
    </mesh>
  )
}

function FloatingElements() {
  const group1Ref = useRef<THREE.Group>(null)
  const group2Ref = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (group1Ref.current) {
      group1Ref.current.position.y = Math.sin(clock.elapsedTime * 0.5) * 0.5
    }
    if (group2Ref.current) {
      group2Ref.current.position.y = Math.sin(clock.elapsedTime * 0.5 + Math.PI) * 0.3
    }
  })

  return (
    <>
      <group ref={group1Ref} position={[0, 0, 0]}>
        <mesh position={[3, 1, 0]}>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshPhongMaterial color="#9B8B7E" opacity={0.7} transparent />
        </mesh>
      </group>

      <group ref={group2Ref} position={[0, 0, 0]}>
        <mesh position={[-3, -1, 0]}>
          <dodecahedronGeometry args={[0.6]} />
          <meshPhongMaterial color="#D4A857" opacity={0.6} transparent />
        </mesh>
      </group>
    </>
  )
}

export default function AnimatedOrbs() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 50 }} className="w-full h-full">
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />

      <RotatingOrb />
      <FloatingElements />
    </Canvas>
  )
}
