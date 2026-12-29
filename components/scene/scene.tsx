"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { startScene } from "@/scene/start"
import { FIRST_STOP, HOME, WORK } from "@/scene/timeline"
import styles from "./scene.module.css"

const anchors = [
  { id: "path", at: FIRST_STOP },
  { id: "work", at: WORK },
  { id: "contact", at: HOME },
]

const screens = (count: number) => `calc(${count} * 100svh)`

/** A tall page with one window that stays put. Scrolling moves what is inside the window. */
export function Scene({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => (root.current ? startScene(root.current) : undefined), [])

  return (
    <main ref={root} className={styles.track} data-part="track" style={{ height: screens(HOME + 1) }}>
      {anchors.map(({ id, at }) => (
        <span key={id} id={id} className={styles.anchor} style={{ top: screens(at) }} />
      ))}
      <div className={styles.view} data-part="view">
        {children}
      </div>
    </main>
  )
}
