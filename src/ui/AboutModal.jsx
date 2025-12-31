// src/ui/AboutModal.jsx
import { ABOUT } from "../data/about"
import "./About.css"

export default function AboutModal({ open, onClose }) {
  if (!open) return null

  return (
    <div className="about-backdrop">
      <div className="about-modal">

        {/* HEADER */}
        <div className="about-header">
          <h2>О проекте</h2>
          <button className="about-close" onClick={onClose}>×</button>
        </div>

        <div className="about-content">

          {/* LORE */}
          <section className="about-section">
            <h3>Дорога создания идеи</h3>
            <p className="about-text">
              {ABOUT.lore}
            </p>
          </section>

          {/* PLANETS */}
          <section className="about-section">
            <h3>Значения планет</h3>
            <div className="about-planets">
              {Object.entries(ABOUT.planets).map(([name, text]) => (
                <div key={name} className="about-planet">
                  <span className="about-planet-name">{name}</span>
                  <span className="about-planet-text">{text}</span>
                </div>
              ))}
            </div>
          </section>

          {/* AUTHOR */}
          <section className="about-section">
            <h3>Текст от меня</h3>
            <p className="about-text">
              {ABOUT.authorText}
            </p>
          </section>

          {/* GREETINGS */}
          <section className="about-section">
            <h3>Поздравления</h3>
            <p className="about-text">
              {ABOUT.greetings}
            </p>
          </section>

          {/* CONTACTS */}
          <section className="about-section">
            <h3>Контакты</h3>
            <div className="about-contacts">
              <a href={ABOUT.contacts.telegram} target="_blank">Telegram</a>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}