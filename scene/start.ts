import { city } from "./actors/city"
import { ending } from "./actors/ending"
import { hero } from "./actors/hero"
import { rocket } from "./actors/rocket"
import { scenery } from "./actors/scenery"
import { sky } from "./actors/sky"
import { stops } from "./actors/stops"
import { work } from "./actors/work"
import { camera } from "./camera"
import { part } from "./dom"
import { ink } from "./ink"
import { measure } from "./layout"

/** Runs the scene inside `root`. Returns a function that stops it. */
export function startScene(root: HTMLElement) {
  const view = part(root, "view")
  const actors = [sky, city, hero, rocket, stops, scenery, work, ending, ink].map((create) => create(root))
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

  let layout = measure(view)
  let scroll = window.scrollY / layout.height
  let request = 0
  let last = performance.now()
  const started = last
  const pointer = { x: 0, y: 0 }
  const mouse = { x: 0, y: 0 }

  const resize = () => {
    layout = measure(view)
    root.style.setProperty("--city-width", `${layout.city.width}px`)
    root.style.setProperty("--city-height", `${layout.city.height}px`)
  }

  const movePointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    pointer.x = (event.clientX / layout.width) * 2 - 1
    pointer.y = (event.clientY / layout.height) * 2 - 1
  }

  const tick = (now: number) => {
    request = requestAnimationFrame(tick)
    const elapsed = Math.min(60, Math.max(0, now - last))
    last = now

    const calm = reducedMotion.matches
    const target = window.scrollY / layout.height
    scroll += (target - scroll) * (calm ? 1 : 1 - Math.exp(-elapsed / 110))
    if (Math.abs(target - scroll) < 0.0001) scroll = target

    const follow = 1 - Math.exp(-elapsed / 320)
    mouse.x += ((calm ? 0 : pointer.x) - mouse.x) * follow
    mouse.y += ((calm ? 0 : pointer.y) - mouse.y) * follow

    const frame = { time: now, age: now - started, scroll, mouse, calm, ...camera(scroll, layout.height) }
    for (const act of actors) act(frame, layout)
  }

  const watcher = new ResizeObserver(resize)
  watcher.observe(view)
  window.addEventListener("pointermove", movePointer)
  resize()
  root.dataset.ready = "true"
  request = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(request)
    watcher.disconnect()
    window.removeEventListener("pointermove", movePointer)
    delete root.dataset.ready
  }
}
