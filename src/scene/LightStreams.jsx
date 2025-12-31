import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function LightStreams({ target = null, dimmed = false }) {
  const group = useRef()
  const attract = useRef(0)
  const targetPos = useRef(new THREE.Vector3())

  const streams = useMemo(() => {
    const lines = []

    for (let i = 0; i < 20; i++) {
      const radius = 6 + Math.random() * 6
      const angle = Math.random() * Math.PI * 2
      const height = (Math.random() - 0.5) * 4

      const points = []
      for (let j = 0; j < 18; j++) {
        points.push(
          new THREE.Vector3(
            Math.cos(angle) * radius + Math.sin(j * 0.35) * 0.5,
            height + j * 0.12,
            Math.sin(angle) * radius + Math.cos(j * 0.35) * 0.5
          )
        )
      }

      const geometry = new THREE.BufferGeometry().setFromPoints(points)

      const material = new THREE.LineBasicMaterial({
        color: new THREE.Color("#b9a9ff"),
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })

      lines.push({ geometry, material })
    }

    return lines
  }, [])

  useFrame((_, delta) => {
    if (!group.current) return

    // базовое движение
    group.current.rotation.y += delta * (dimmed ? 0.004 : 0.01)
    group.current.rotation.x += delta * 0.002

    // плавное притяжение
    const want = target ? 1 : 0
    attract.current += (want - attract.current) * 0.05

    if (target) {
      target.getWorldPosition(targetPos.current)

      group.current.position.lerp(
        targetPos.current.clone().multiplyScalar(0.12),
        attract.current * 0.04
      )
    } else {
      group.current.position.lerp(
        new THREE.Vector3(0, 0, 0),
        0.04
      )
    }

    // мягкая смена цвета
    group.current.children.forEach((line) => {
      if (!line.material) return

      const base = new THREE.Color("#b9a9ff")
      const focus = new THREE.Color("#ffd77a")

      line.material.color.lerp(
        target ? focus : base,
        0.02
      )
    })
  })

  return (
    <group ref={group}>
      {streams.map((s, i) => (
        <line
          key={i}
          geometry={s.geometry}
          material={s.material}
        />
      ))}
    </group>
  )
}