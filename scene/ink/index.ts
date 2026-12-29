import { part } from "../dom"
import type { Actor, Layout } from "../types"
import { drawBirds } from "./birds"
import { drawNightLight } from "./night-light"
import { createSmoke } from "./smoke"
import { drawStars } from "./stars"

/** Twelve pictures a second, like a drawn film. */
const PICTURE_MS = 83

/** Everything drawn by code: one canvas behind the city, one in front of it. */
export function ink(root: HTMLElement): Actor {
  const back = part<HTMLCanvasElement>(root, "ink-back")
  const front = part<HTMLCanvasElement>(root, "ink-front")
  const drawSmoke = createSmoke()
  let lastPicture = -1

  return (frame, layout) => {
    const picture = Math.floor(frame.time / PICTURE_MS)
    if (picture === lastPicture) return
    lastPicture = picture

    const behind = clear(back, layout)
    drawStars(behind, frame, layout)
    drawBirds(behind, frame, layout)

    const infront = clear(front, layout)
    drawNightLight(infront, frame, layout)
    drawSmoke(infront, frame, layout)
  }
}

function clear(canvas: HTMLCanvasElement, { width, height }: Layout) {
  const density = Math.min(window.devicePixelRatio || 1, 2)
  const pixelWidth = Math.round(width * density)
  const pixelHeight = Math.round(height * density)
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth
    canvas.height = pixelHeight
  }
  const context = canvas.getContext("2d")!
  context.setTransform(density, 0, 0, density, 0, 0)
  context.clearRect(0, 0, width, height)
  return context
}
