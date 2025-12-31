// src/scene/CameraRig.jsx
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

const HOME_POS = new THREE.Vector3(0, 0, 10)
const HOME_LOOK = new THREE.Vector3(0, 0, 0)

export default function CameraRig({ target }) {
  const targetPos = useRef(new THREE.Vector3())
  const desiredPos = useRef(new THREE.Vector3())
  const lookAtMatrix = useRef(new THREE.Matrix4())
  const targetQuat = useRef(new THREE.Quaternion())

  useFrame((state, delta) => {
    const { camera, mouse } = state

    if (target) {
      // 🎯 ФОКУС НА ПЛАНЕТЕ
      target.getWorldPosition(targetPos.current)

      desiredPos.current
        .copy(targetPos.current)
        .add(new THREE.Vector3(0, 0, 2.8))

      camera.position.lerp(
        desiredPos.current,
        1 - Math.exp(-3 * delta)
      )

      lookAtMatrix.current.lookAt(
        camera.position,
        targetPos.current,
        new THREE.Vector3(0, 1, 0)
      )
    } else {
      // 🏠 ВОЗВРАТ ДОМОЙ + параллакс
      desiredPos.current.set(
        mouse.x * 0.8,
        mouse.y * 0.6,
        HOME_POS.z
      )

      camera.position.lerp(
        desiredPos.current,
        1 - Math.exp(-2.5 * delta)
      )

      lookAtMatrix.current.lookAt(
        camera.position,
        HOME_LOOK,
        new THREE.Vector3(0, 1, 0)
      )
    }

    targetQuat.current.setFromRotationMatrix(
      lookAtMatrix.current
    )
    camera.quaternion.slerp(
      targetQuat.current,
      1 - Math.exp(-4 * delta)
    )
  })

  return null
}