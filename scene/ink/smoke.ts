import { mix, ramp } from "../math"
import { rocketPose } from "../rocket-pose"
import { IGNITION } from "../timeline"
import type { Frame, Layout } from "../types"

type Puff = { x: number; y: number; vx: number; vy: number; radius: number; growth: number; age: number; life: number }
type Pose = ReturnType<typeof rocketPose>

const MAX_PUFFS = 80

const ink = { outline: "#101d33", shade: "#d9a67e", paper: "#fbf0d6" }

const flame = [
  { color: ink.outline, width: 1.28, length: 1.05 },
  { color: "#e4552f", width: 1.1, length: 1 },
  { color: "#f7ad45", width: 0.72, length: 0.72 },
  { color: "#fff3cf", width: 0.36, length: 0.44 },
]

/** Steam on the roof, then smoke and flame. Call the result once per drawn picture. */
export function createSmoke() {
  let puffs: Puff[] = []
  let lastDrop = 0
  let picture = 0

  return (canvas: CanvasRenderingContext2D, frame: Frame, layout: Layout) => {
    const fall = frame.drop - lastDrop
    lastDrop = frame.drop
    picture++
    if (frame.calm || frame.returning) {
      puffs = []
      return
    }

    const pose = rocketPose(frame, layout)
    const unit = layout.city.width * 0.01

    if (!pose.burning && picture % 26 < 5) puffs.push(steam(pose, unit))
    if (pose.burning && pose.nozzle.y > -layout.height * 0.2) puffs.push(...exhaust(pose, unit, frame.scroll))
    puffs = move(puffs, fall, layout.height).slice(-MAX_PUFFS)

    const flameOn = frame.scroll > IGNITION + 0.12
    if (!flameOn) return drawPuffs(canvas, puffs, layout)

    const reach = drawFlame(canvas, pose, unit, picture % 2 === 0)
    // In flight, the first bit of smoke would cover the flame.
    const clear = puffs.filter((puff) => pose.flying < 0.35 || puff.y > pose.nozzle.y + reach * 0.62)
    drawPuffs(canvas, clear, layout)
  }
}

const steam = ({ nozzle }: Pose, unit: number): Puff => ({
  x: nozzle.x + unit * 2.1,
  y: nozzle.y - unit * 5.5,
  vx: unit * 0.35,
  vy: -unit * 0.1,
  radius: unit * 0.35,
  growth: unit * 0.1,
  age: 0,
  life: 15,
})

function exhaust({ nozzle, scale, flying }: Pose, unit: number, scroll: number): Puff[] {
  const power = ramp(IGNITION, 0.85, scroll)
  const onRoof = 1 - flying
  const step = unit * 2.6 * scale
  return [0, 1, 2].map((i) => {
    const side = Math.random() * 2 - 1
    const size = unit * (0.6 + Math.random() * 0.8)
    return {
      x: nozzle.x + side * unit * mix(0.7 * scale, 2.4, onRoof),
      y: nozzle.y + step * flying * (1 + i / 3) + unit * onRoof * (2.4 - Math.random() * 1.6),
      vx: side * unit * mix(0.12, 1.7, onRoof) * power,
      vy: mix(step, unit * (0.25 - Math.random() * 0.5), onRoof),
      radius: size * mix(0.75 * scale, 1.1, onRoof),
      growth: size * mix(0.1 * scale, 0.28, onRoof) * power,
      age: 0,
      life: mix(20, 16, onRoof),
    }
  })
}

const move = (puffs: Puff[], fall: number, height: number) =>
  puffs
    .map((puff) => ({
      ...puff,
      x: puff.x + puff.vx,
      y: puff.y + puff.vy + fall,
      vx: puff.vx * 0.93,
      radius: puff.radius + puff.growth,
      age: puff.age + 1,
    }))
    .filter((puff) => puff.age <= puff.life && puff.y < height * 1.3)

/** Each colour goes over all puffs before the next, so they join into one cloud. */
function drawPuffs(canvas: CanvasRenderingContext2D, puffs: Puff[], { city }: Layout) {
  const outline = (2.2 * city.width) / 1600
  const round = (color: string, dot: (puff: Puff, radius: number) => [number, number, number]) => {
    canvas.fillStyle = color
    for (const puff of puffs) {
      const spent = puff.age / puff.life
      const radius = puff.radius * (spent > 0.6 ? 1 - (spent - 0.6) / 0.4 : 1)
      if (radius < 0.6) continue
      canvas.beginPath()
      canvas.arc(...dot(puff, radius), 0, Math.PI * 2)
      canvas.fill()
    }
  }
  round(ink.outline, (puff, r) => [puff.x, puff.y, r + outline])
  round(ink.shade, (puff, r) => [puff.x, puff.y, r])
  round(ink.paper, (puff, r) => [puff.x - r * 0.14, puff.y - r * 0.18, r * 0.86])
}

/** Returns the flame's length. */
function drawFlame(canvas: CanvasRenderingContext2D, { nozzle, scale, flying }: Pose, unit: number, flicker: boolean) {
  const reach = unit * (flicker ? 5.2 : 6.8) * scale * mix(0.55, 1, flying)
  const half = unit * 1.35 * scale
  const top = nozzle.y - unit * 0.4
  for (const { color, width, length } of flame) {
    const side = half * width
    const tip = nozzle.y + reach * length
    const middle = nozzle.y + reach * length * 0.45
    canvas.fillStyle = color
    canvas.beginPath()
    canvas.moveTo(nozzle.x - side, top)
    canvas.quadraticCurveTo(nozzle.x - side * 1.35, middle, nozzle.x + half * (flicker ? 0.22 : -0.22), tip)
    canvas.quadraticCurveTo(nozzle.x + side * 1.35, middle, nozzle.x + side, top)
    canvas.fill()
  }
  return reach
}
