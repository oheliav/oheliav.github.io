import { ramp } from "../math"
import type { Frame, Layout } from "../types"

const COUNT = 70

/** Small drawn crosses. Fainter behind the words. */
export function drawStars(ink: CanvasRenderingContext2D, frame: Frame, { width, height, portrait }: Layout) {
  const night = ramp(1.6, 3.4, frame.scroll)
  if (night === 0) return

  ink.strokeStyle = "#dceefa"
  ink.lineWidth = 1.5
  for (const bright of [false, true]) {
    ink.globalAlpha = night * (bright ? 0.75 : portrait ? 0.14 : 0.28)
    ink.beginPath()
    for (let i = 0; i < COUNT; i++) {
      const x = ((i * 0.61803) % 1) * width
      const depth = 0.1 + 0.12 * (i % 3)
      const y = (((i * 0.41421) % 1) * height * 1.1 + frame.skyDrop * depth) % (height * 1.1)
      const clearOfWords = portrait ? y > height * 0.6 : x > width * 0.42
      if (clearOfWords !== bright) continue
      const size = 1.5 + (i % 4) * 1.1
      ink.moveTo(x - size, y)
      ink.lineTo(x + size, y)
      ink.moveTo(x, y - size)
      ink.lineTo(x, y + size)
    }
    ink.stroke()
  }
  ink.globalAlpha = 1
}
