import type { Stop } from "@/content/stops"
import { StopPatches } from "./stop-patches"
import styles from "./stop-card.module.css"

export function StopCard({ stop }: { stop: Stop }) {
  return (
    <section className={styles.stop} data-part="stop">
      <p className={styles.when}>{stop.when}</p>
      <h2 className="poster-title">{stop.name}</h2>
      <p className={styles.role}>{stop.role}</p>
      <p>{stop.text}</p>
      {stop.more && (
        <details className={styles.more}>
          <summary className="hand-link">{stop.more.label}</summary>
          <p>{stop.more.text}</p>
        </details>
      )}
      {stop.projects && <StopPatches ids={stop.projects} />}
    </section>
  )
}
