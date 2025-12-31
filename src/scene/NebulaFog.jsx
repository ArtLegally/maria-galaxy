import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function NebulaFog({ dimmed = false }) {
  const ref = useRef()

  useFrame((_, delta) => {
    if (!ref.current) return

    // медленное движение
    ref.current.rotation.y += delta * 0.01
    ref.current.rotation.x += delta * 0.004

    // дыхание
    const t = performance.now() * 0.00025
    const scale = 1 + Math.sin(t) * 0.025
    ref.current.scale.setScalar(scale)
  })

  return (
    <group ref={ref}>
      {/* Внутренний плотный слой */}
      <mesh scale={12}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial
          color="#8a7cff"
          transparent
          opacity={dimmed ? 0.05 : 0.12}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Средний слой */}
      <mesh scale={18}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial
          color="#6b5cff"
          transparent
          opacity={dimmed ? 0.035 : 0.08}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Внешний мягкий слой */}
      <mesh scale={26}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshBasicMaterial
          color="#3b2a6f"
          transparent
          opacity={dimmed ? 0.02 : 0.045}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  )
}