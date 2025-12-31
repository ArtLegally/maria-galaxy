// src/ui/Dock.jsx
import DockItem from "./DockItem"

import galleryIcon from "./icons/gallery.svg"
import timelineIcon from "./icons/timeline.svg"
import aboutIcon from "./icons/about.svg"

export default function Dock({ onOpenGallery, onOpenTimeline, onOpenAbout }) {
  return (
    <div
      style={{
        position: "fixed",
        left: 24,
        top: "50%",
        transform: "translateY(-50%)",

        zIndex: 1000,
        pointerEvents: "auto",

        display: "flex",
        flexDirection: "column",
        gap: 14,
        padding: 14,
        borderRadius: 18,
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.18)",
        boxShadow: "0 20px 40px rgba(0,0,0,0.35)"
      }}
    >
      <DockItem
        icon={galleryIcon}
        label="Галерея"
        onClick={() => {
            console.log("GALLERY CLICK");
            onOpenGallery();
        }}
      />

      <DockItem
        icon={timelineIcon}
        label="История проекта"
        onClick={() => {
            console.log("TIMELINE CLICK")
            onOpenTimeline()
        }}
      />

      <DockItem
        icon={aboutIcon}
        label="О проекте"
        onClick={onOpenAbout}
      />
    </div>
  )
}