// src/ui/TimelineModal.jsx
import { TIMELINE } from "../data/timeLine"
import "./TimeLine.css"

export default function TimelineModal({ open, onClose }) {
  if (!open) return null

  return (
    <div className="timeline-backdrop">
      <div className="timeline-modal">

        {/* HEADER */}
        <div className="timeline-header">
          <h2>История проекта</h2>
          <button className="timeline-close" onClick={onClose}>
            ×
          </button>
        </div>

        {/* CONTENT */}
        <div className="timeline-content">
          <div className="timeline-inner">

            {/* ЛИНИЯ */}
            <div className="timeline-line" />

            {TIMELINE.map((item, index) => (
              <div
                key={item.id}
                className={`timeline-item ${
                  index % 2 === 0 ? "left" : "right"
                }`}
              >
                <div className="timeline-dot" />

                <div className="timeline-card">
                  <div className="timeline-date">{item.date}</div>
                  <div className="timeline-text">{item.text}</div>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  )
}