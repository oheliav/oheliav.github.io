import type { Frame, Layout } from "../types"

const flock = Array.from({ length: 8 }, (_, i) => ({
  x: -i * 0.035 - (i % 3) * 0.02,
  y: ((i * 37) % 11) / 110,
  phase: i * 0.7,
}))

export function drawBirds(ink: CanvasRenderingContext2D, frame: Frame, { width, height, portrait, city }: Layout) {
  if (frame.calm || frame.scroll > 1.6) return

  ink.strokeStyle = "#fbf0d6"
  ink.lineCap = "round"
  ink.lineWidth = Math.max(1.8, city.width * 0.0016)

  const along = (frame.age / 26000 + 0.42) % 1.5
  const wing = city.width * 0.0062
  for (const bird of flock) {
    const x = (bird.x + along) * width
    const drift = Math.sin(along * 4 + bird.phase) * height * 0.018
    const y = height * ((portrait ? 0.44 : 0.5) + bird.y) - drift + frame.drop * 0.75
    const flap = Math.sin(frame.time * 0.0102 + bird.phase * 2) * wing * 0.75
    ink.beginPath()
    ink.moveTo(x - wing, y - flap)
    ink.quadraticCurveTo(x - wing * 0.4, y - wing * 0.35 - flap * 0.3, x, y)
    ink.quadraticCurveTo(x + wing * 0.4, y - wing * 0.35 - flap * 0.3, x + wing, y - flap)
    ink.stroke()
  }
}
