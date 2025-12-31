// src/scene/Nebula.jsx
import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export default function Nebula() {
  const ref = useRef()

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color("#1a1640") },
        uColorB: { value: new THREE.Color("#090726") }
      },
      vertexShader: `
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vPos;
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;

        float noise(vec3 p) {
          return sin(p.x * 1.2) * sin(p.y * 1.1) * sin(p.z * 1.3);
        }

        void main() {
          float n = noise(vPos + uTime * 0.15);
          float alpha = smoothstep(-0.2, 0.6, n) * 0.15;
          vec3 color = mix(uColorA, uColorB, n * 0.5 + 0.5);
          gl_FragColor = vec4(color, alpha);
        }
      `
    })
  }, [])

  useFrame((_, delta) => {
    if (!ref.current) return
    material.uniforms.uTime.value += delta
    ref.current.rotation.y += delta * 0.005
  })

  return (
    <mesh ref={ref} scale={40}>
      <sphereGeometry args={[1, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}