// src/scene/Planet.jsx
import { useFrame, } from "@react-three/fiber"
import { Html } from'@react-three/drei'
import { useRef, useState, useEffect } from "react"
import * as THREE from "three"

export default function Planet({ name, color, radius, position, onClick, meshRef, active, dimmed }) {
    const ref = useRef()
    const [hovered, setHovered] = useState(false)

    useEffect(() => {
        if (meshRef) meshRef(ref.current)
    }, [meshRef])

    useFrame((state, delta) => {
        if (!ref.current) return

        const mat = ref.current.material

        // вращение + дыхание (оставляем)
        ref.current.rotation.y += delta * 0.25

        const t = state.clock.elapsedTime
        const scale = 1 + Math.sin(t * 1.4) * 0.03
        ref.current.scale.setScalar(scale)

        // ==========================
        // ✨ ВИЗУАЛЬНЫЕ СОСТОЯНИЯ
        // ==========================

        // выбранная планета
        const targetEmissive = active ? 1.0 : dimmed ? 0.15 : 0.6
        const targetOpacity = dimmed ? 0.35 : 1.0
        const targetRoughness = dimmed ? 0.85 : 0.4

        mat.emissiveIntensity += (targetEmissive - mat.emissiveIntensity) * 0.08
        mat.opacity += (targetOpacity - mat.opacity) * 0.08
        mat.roughness += (targetRoughness - mat.roughness) * 0.08

        mat.transparent = mat.opacity < 1

        // Затухание неактивных
        if (ref.current?.material) {
            const tergetOpacity = dimmed ? 0.25 : 1
            ref.current.material.opacity +=
                (tergetOpacity - ref.current.material.opacity) * 0.8
            ref.current.material.transparent = true
        }
    })


  return (
    <group position={position}>
        {/* основная планета */}
        <mesh 
            ref={ref}
            onPointerDown={(e) => {
                e.stopPropagation()
                onClick?.()
            }}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
        >
        <sphereGeometry args={[radius, 48, 48]} />
        <meshStandardMaterial
            color={color}
            roughness={dimmed ? 0.9 : 0.4}
            metalness={0.05}
            emissive={color}
            emissiveIntensity={active ? 0.8 : 0.2}
            transparent
        />

        <Html distanceFactor={10} center style={{ pointerEvents: "none" }}>
            <div
                style={{
                    color: 'white',
                    fontSize: 14,
                    fontWeight: 500,
                    textShadow: '0 0 10px rgba(0,0,0,0.8)',
                    pointerEvents: 'none',
                    userSelect: 'none'
                }}
            >
                {name}
            </div>
        </Html>

        </mesh>

        {/* аура */}
        <mesh scale={1.25}>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshBasicMaterial
            color={color}
            transparent
            opacity={0.15}
            depthWrite={false}
        />
        </mesh>
    </group>
    )
}