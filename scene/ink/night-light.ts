import { endingShown } from "../actors/ending"
import type { Frame, Layout } from "../types"

/** The rocket, now a small light that crosses the night sky. */
export function drawNightLight(ink: CanvasRenderingContext2D, frame: Frame, { width, height }: Layout) {
  const shown = endingShown(frame.scroll)
  if (frame.calm || shown === 0) return

  const along = (frame.time / 21000) % 1
  const x = width * (1.05 - along * 1.15)
  const y = height * (0.15 - 0.09 * Math.sin(along * Math.PI))

  ink.globalAlpha = shown
  ink.strokeStyle = "#ffd08a"
  ink.lineWidth = 2.5
  ink.lineCap = "round"
  ink.beginPath()
  ink.moveTo(x, y)
  ink.lineTo(x + width * 0.012, y)
  ink.stroke()
  ink.fillStyle = "#fbf0d6"
  ink.beginPath()
  ink.arc(x, y, 2.6, 0, Math.PI * 2)
  ink.fill()
  ink.globalAlpha = 1
}
