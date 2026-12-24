"use client"

import { useState, type CSSProperties } from "react"
import s from "./frametake.module.css"

/*
 * A working copy of FrameTake's Style panel. The presets, padding range,
 * camera sizes and proportions match Sources/Layout.swift in the app, so
 * what this shows is what a recording looks like.
 */
type Preset = { name: string; image?: string; colors?: [string, string] }

const scenery: Preset[] = [
  { name: "Harbour Dawn", image: "harbour-morning" },
  { name: "Harbour Day", image: "harbour-day" },
  { name: "Harbour Dusk", image: "harbour-evening" },
  { name: "Harbour Night", image: "harbour-night" },
  { name: "Coastal Day", image: "coast-day" },
  { name: "Coastal Night", image: "coast-night" },
]

const colors: Preset[] = [
  { name: "Dusk", colors: ["#241f3d", "#85578a"] },
  { name: "Lagoon", colors: ["#0f303d", "#428a80"] },
  { name: "Chalk", colors: ["#bfc2d1", "#faebd4"] },
  { name: "Ink", colors: ["#111318", "#111318"] },
  { name: "Clay", colors: ["#663338", "#d48f78"] },
  { name: "Moss", colors: ["#1c332b", "#7d945e"] },
]

const corners = ["Top left", "Top right", "Bottom left", "Bottom right"] as const
type Corner = (typeof corners)[number]
type Camera = "Circle" | "Rounded square" | "Off"

const src = (name: string) => `/frametake/${name}.webp`
const fill = (p: Preset): CSSProperties =>
  p.image
    ? { backgroundImage: `url(${src(p.image)})` }
    : { backgroundImage: `linear-gradient(135deg, ${p.colors![0]}, ${p.colors![1]})` }

export default function StyleStage() {
  const [preset, setPreset] = useState<Preset>(scenery[3])
  const [padding, setPadding] = useState(9)
  const [camera, setCamera] = useState<Camera>("Circle")
  const [corner, setCorner] = useState<Corner>("Bottom right")

  const swatches = (label: string, items: Preset[]) => (
    <div role="group" aria-label={label}>
      <span className={s.controlLabel}>{label}</span>
      <div className={s.swatches}>
        {items.map((p) => (
          <button
            key={p.name}
            type="button"
            className={s.swatch}
            aria-pressed={preset.name === p.name}
            onClick={() => setPreset(p)}
          >
            <span className={s.swatchArt} style={fill(p)} />
            <span className={s.swatchName}>{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div className={s.studio}>
      <div
        className={s.stage}
        role="img"
        aria-label={`Example recording: a window on the ${preset.name} backdrop${
          camera === "Off" ? "" : `, with a webcam ${camera === "Circle" ? "circle" : "square"} at the ${corner.toLowerCase()}`
        }`}
      >
        {[...scenery, ...colors].map((p) => (
          <div key={p.name} className={s.backdrop} data-on={preset.name === p.name || undefined} style={fill(p)} />
        ))}
        <div className={s.take} style={{ inset: `${padding}cqh` }}>
          <div className={s.takeBar}>
            <i />
            <i />
            <i />
          </div>
          <div className={s.takeBody}>
            <strong>Video walkthrough</strong>
            <span>A short guide for reviewing a new workspace.</span>
            <ul>
              <li>Open the project and show the main workspace</li>
              <li>Walk through the parts someone will use first</li>
              <li>Close with one clear next step</li>
            </ul>
          </div>
        </div>
        {camera !== "Off" && (
          <div
            className={s.camera}
            data-top={corner.startsWith("Top") || undefined}
            data-left={corner.endsWith("left") || undefined}
            data-square={camera === "Rounded square" || undefined}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8.2" r="3.7" />
              <path d="M4.8 19.6c0-4 3.2-6.4 7.2-6.4s7.2 2.4 7.2 6.4c0 .5-.3.8-.8.8H5.6c-.5 0-.8-.3-.8-.8Z" />
            </svg>
          </div>
        )}
      </div>

      <div className={s.controls}>
        {swatches("Scenery", scenery)}
        {swatches("Colors", colors)}
        <div className={s.framing}>
          <label className={s.slider}>
            <span className={s.controlLabel}>Padding</span>
            <input type="range" min={0} max={22} value={padding} onChange={(e) => setPadding(Number(e.target.value))} />
          </label>
          <label>
            <span className={s.controlLabel}>Camera shape</span>
            <select value={camera} onChange={(e) => setCamera(e.target.value as Camera)}>
              <option>Circle</option>
              <option>Rounded square</option>
              <option>Off</option>
            </select>
          </label>
          <label>
            <span className={s.controlLabel}>Camera corner</span>
            <select value={corner} disabled={camera === "Off"} onChange={(e) => setCorner(e.target.value as Corner)}>
              {corners.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  )
}
