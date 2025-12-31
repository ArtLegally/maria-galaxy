import { useState } from "react"
import GalleryCard from "./GalleryCard"
import { GALLERY } from "../data/gallery"
import "./gallery.css"

export default function GalleryModal({ open, onClose }) {
  const [activeImage, setActiveImage] = useState(null)

  if (!open) return null

  return (
    <>
      {/* MODAL */}
      <div className="gallery-backdrop">
        <div className="gallery-modal">

          <div className="gallery-header">
            <h2>Галерея Прекрасного</h2>
            <button 
                className="gallery-close"
                onClick={onClose}
            >
                ×
            </button>
          </div>

          <div className="gallery-grid">
            {GALLERY.map((item) => (
              <GalleryCard
                key={item.id}
                image={item.src}
                text={item.text}
                onOpen={() => setActiveImage(item.src)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* FULLSCREEN */}
      {activeImage && (
        <div
          className="gallery-fullscreen"
          onClick={() => setActiveImage(null)}
        >
          <img src={activeImage} alt="" />
        </div>
      )}
    </>
  )
}