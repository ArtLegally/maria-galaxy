// src/scene/Orbit.jsx
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function Orbit({ speed = 0.2, children, active }) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (!ref.current) return

    ref.current.rotation.y += delta * speed

    if (active) {
      const t = state.clock.elapsedTime
      const pulse = 0.25 + Math.sin(t * 2) * 0.1
      ref.current.children[0].material.opacity = pulse
    } else {
      ref.current.children[0].material.opacity = 0.12
    }
  })

  return (
    <group ref={ref}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.9, 3.1, 64]} />
        <meshBasicMaterial
          color="white"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {children}
    </group>
  )
}