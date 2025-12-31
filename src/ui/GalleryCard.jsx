// src/ui/GalleryCard.jsx
import { useState } from "react"

export default function GalleryCard({ image, text, onOpen }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className="gallery-card"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={onOpen}
    >
      <div className={`gallery-card-inner ${flipped ? "flipped" : ""}`}>
        
        {/* FRONT */}
        <div className="gallery-card-face front">
          <img src={image} alt="" />
        </div>

        {/* BACK */}
        <div className="gallery-card-face back">
          <p>{text}</p>
        </div>

      </div>
    </div>
  )
}