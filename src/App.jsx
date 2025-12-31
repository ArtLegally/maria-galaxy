// src/App.jsx
import { Canvas } from "@react-three/fiber"
import Planet from "./scene/Planet"
import CameraRig from "./scene/CameraRig"
import Orbit from "./scene/Orbit"
import { useState, useRef, useEffect } from "react"
import { PLANET_TEXTS } from "./data/texts"
import { PLANETS } from "./data/planets"
import Nebula from "./scene/Nebula"
import DustParticles from "./scene/DustParticles"
import NebulaFog from "./scene/NebulaFog"
import { Line } from "@react-three/drei"
import { PLANET_COLORS } from "./data/colors"
import Dock from "./ui/Dock"
import GalleryModal from "./ui/GalleryModal"
import TimeLineModal from "./ui/TimeLineModal"
import AboutModal from "./ui/AboutModal"
import Intro from "./ui/Intro"

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [timeLineOpen, setTimeLineOpen] = useState(false)
  const[cardVisible, setCardVisible] = useState(false)
  const noteOrbitRef = useRef()
  const orbitRefs = useRef({})
  const [selectedPlanet, setSelectedPlanet] = useState(null)
  const [focusMode, setFocusMode] = useState(false)
  const planetRefs = useRef({})
  const selectedObject = selectedPlanet
    ? planetRefs.current[selectedPlanet]
    : null

  const selectedPosition = useRef(null)
  useEffect(() => {
    if (selectedPlanet) {
      setCardVisible(true)
    } else {
      setCardVisible(false)
    }
  }, [selectedPlanet])

  const textLines = selectedPlanet
    ? PLANET_TEXTS[selectedPlanet].split("\n")
    : []

  const getCardGradient = (color) => {
    return `
      linear-gradient(
        135deg,
        ${color}33,
        ${color}11
      )
    `
  }

  return (
    <>
      {!introDone && (
        <Intro onFinish={() => setIntroDone(true)} />
      )}

      {introDone && (
        <div style={{ width: "100vw", height: "100vh", background: "#050428" }}>
          <Canvas 
            camera={{ position: [0, 0, 6], fov: 50 }}
            style={{
              position: "fixed",
              inset: 0,
              pointerEvents: "auto",
              zIndex: 0
            }}
          >
            
            
            <Nebula />

            <DustParticles dimmed={!!selectedPlanet} /> 

            <ambientLight intensity={0.6} />
            <pointLight position={[6, 4, 6]} intensity={1} />

            <NebulaFog dimmed={!!selectedPlanet } />

            {PLANETS.map((p) => {
              const planetNode = (
                <Planet
                  key={p.name}
                  name={p.name}
                  color={p.color}
                  radius={p.radius}
                  position={p.position}
                  active={selectedPlanet === p.name}
                  dimmed={selectedPlanet && selectedPlanet !== p.name}
                  onClick={() => setSelectedPlanet(p.name)}
                  meshRef={(mesh) => (planetRefs.current[p.name] = mesh)}
                />
              )

              return p.orbitSpeed > 0 ? (
                <Orbit
                  key={p.name}
                  speed={p.orbitSpeed}
                  active={selectedPlanet === p.name}
                >
                  {planetNode}
                </Orbit>
              ) : (
                planetNode
              )
            })}

            <CameraRig target={selectedObject} />
            
          </Canvas>
          
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 10,
              pointerEvents: "none"
            }}
          >
            <div style={{ pointerEvents: "auto" }}>
              <Dock 
                onOpenGallery={() => setGalleryOpen(true)}
                onOpenTimeline={() => setTimeLineOpen(true)}
                onOpenAbout={() => setAboutOpen(true)}
              />
            </div>
          </div>
          
          <TimeLineModal
            open={timeLineOpen}
            onClose={() => setTimeLineOpen(false)}
          />

          <AboutModal
            open={aboutOpen}
            onClose={() => setAboutOpen(false)}
          />

          {galleryOpen && (
            <GalleryModal
              open={galleryOpen}
              onClose={() => setGalleryOpen(false)}
            />
          )}
          

          {selectedPlanet && (
            <div
              style={{
                position: "fixed",
                right: 28,
                bottom: 28,
                width: 360,
                padding: 24,
                borderRadius: 20,

                background: getCardGradient(PLANET_COLORS[selectedPlanet]),
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",

                border: "1px solid rgba(255,255,255,0.25)",
                color: "white",

                boxShadow: "0 30px 60px rgba(0,0,0,0.35)",

                transform: cardVisible
                  ? "translateY(0px) scale(1)"
                  : "translateY(30px) scale(0.96)",
                
                opacity: cardVisible ? 1 : 0,
                transition: "all 0.55s cubic-bezier(0.22, 1, 0.36, 1)"
              }}
            >
              {/* header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontWeight: 500,
                    letterSpacing: "0.3px"
                  }}
                >
                  {selectedPlanet}
                </h3>
                
                <button
                  onClick={() => setSelectedPlanet(null)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "white",
                    fontSize: 22,
                    cursor: "pointer",
                    opacity: 0.6,
                    transition: "opacity 0.2s"
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = 0.6)}
                >
                  ×
                </button>
              </div>
              {/* texts */}
              <div style={{ marginTop: 8 }}>
                {textLines.map((line, i) => (
                  <p
                    key={i}
                    style={{
                      margin: 0,
                      marginBottom: 6,
                      lineHeight: 1.6,
                      opacity: cardVisible ? 1 : 0,
                      transform: cardVisible
                        ? "translateY(0px)"
                        : "translateY(10px)",
                      fontSize: 15,
                      transition: `all 0.45s ease ${i * 0.08}s`
                    }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  )
}