// src/ui/Intro.jsx
import { useEffect, useState } from "react"

export default function Intro({ onFinish }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // мягкое появление
    requestAnimationFrame(() => setVisible(true))
  }, [])

  const handleFinish = () => {
    setVisible(false)
    setTimeout(onFinish, 600)
  }

  return (
    <div
      onClick={handleFinish}
      style={{
        position: "fixed",
        inset: 0,
        background:
          "radial-gradient(circle at center, rgba(18,18,40,0.95), rgba(5,5,15,0.98))",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        zIndex: 9999,
        cursor: "pointer",

        transition: "opacity 0.6s ease",
        opacity: visible ? 1 : 0
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: 560,
          padding: "0 24px",

          transform: visible
            ? "translateY(0px)"
            : "translateY(20px)",
          opacity: visible ? 1 : 0,
          transition:
            "all 0.9s cubic-bezier(0.22, 1, 0.36, 1)"
        }}
      >
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 500,
            fontSize: 42,
            letterSpacing: "0.5px",
            margin: 0
          }}
        >
          Всё начинается с тишины
        </h1>

        <p
          style={{
            marginTop: 20,
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 18,
            lineHeight: 1.7,
            opacity: 0.75
          }}
        >
          Иногда, чтобы увидеть вселенную,  
          нужно просто сделать шаг внутрь
        </p>

        <p
          style={{
            marginTop: 48,
            fontSize: 13,
            letterSpacing: "1.2px",
            opacity: 0.45,
            textTransform: "uppercase"
          }}
        >
          нажми, чтобы войти
        </p>
      </div>
    </div>
  )
}