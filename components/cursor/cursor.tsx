"use client"

import { useEffect, useRef } from "react"
import styles from "./cursor.module.css"

const interactive = "a, button, summary"

/** A dot that inverts what is under it, and opens into a ring over links. */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = root.current
    if (!element || !window.matchMedia("(hover: hover)").matches) return

    const mouse = { x: 0, y: 0 }
    const dot = { x: 0, y: 0 }
    let shown = false
    let request = 0

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      mouse.x = event.clientX
      mouse.y = event.clientY
      element.dataset.over = String(event.target instanceof Element && event.target.closest(interactive) !== null)
      if (!shown) {
        shown = true
        Object.assign(dot, mouse)
        element.dataset.shown = "true"
        request = requestAnimationFrame(follow)
      }
    }
    const follow = () => {
      request = requestAnimationFrame(follow)
      dot.x += (mouse.x - dot.x) * 0.28
      dot.y += (mouse.y - dot.y) * 0.28
      element.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`
    }

    window.addEventListener("pointermove", move)
    return () => {
      window.removeEventListener("pointermove", move)
      cancelAnimationFrame(request)
    }
  }, [])

  return (
    <div ref={root} className={styles.cursor} aria-hidden="true">
      <span className={styles.dot} />
      <span className={styles.ring} />
    </div>
  )
}
