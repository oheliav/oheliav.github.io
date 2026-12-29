"use client"

import { useEffect, useRef } from "react"
import styles from "./ending.module.css"

const pad = (value: number, length = 2) => String(value).padStart(length, "0")

const read = (now: Date) =>
  `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}.${pad(now.getMilliseconds(), 3)}`

/** The visitor's own time. Written straight to the page, so React does not render 20 times a second. */
export function Clock() {
  const time = useRef<HTMLTimeElement>(null)

  useEffect(() => {
    const update = () => {
      if (time.current) time.current.textContent = read(new Date())
    }
    update()
    const interval = setInterval(update, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <p>
      Local time <time ref={time} className={styles.time} />
    </p>
  )
}
