import styles from "./backdrop.module.css"

/** The blueprint paper, and the dark that grows over it. */
export function Sky() {
  return (
    <>
      <div className={styles.sky} data-part="sky">
        <img src="/art/sky.webp" alt="" />
        <img src="/art/sky.webp" alt="" />
        <img src="/art/sky.webp" alt="" />
      </div>
      <div className={styles.space} data-part="space" />
      <canvas className={styles.ink} data-part="ink-back" />
    </>
  )
}

/** Things that float by between the stops. */
export function Scenery() {
  return (
    <>
      <svg className={styles.moon} data-part="moon" viewBox="-110 -110 220 220" aria-hidden="true">
        <circle r="80" />
        <path d="M-100 0h200M0-100v200" strokeDasharray="14 5 3 5" strokeWidth="1" />
        <circle cx="-28" cy="-30" r="17" />
        <path d="M-41-34a14 9 0 0 1 25-3" />
        <circle cx="30" cy="-8" r="10" />
        <path d="M23-11a8 5 0 0 1 14-1" />
        <circle cx="-8" cy="34" r="22" />
        <path d="M-26 28a18 11 0 0 1 35-2" />
        <circle cx="42" cy="36" r="7" />
        <circle cx="-52" cy="12" r="6" />
        <circle cx="14" cy="-50" r="6" />
      </svg>
      <img className={styles.satellite} data-part="satellite" src="/art/satellite.webp" alt="" fetchPriority="low" />
    </>
  )
}

const cityAlt =
  "New York rooftops in ink and print colors, with wooden water towers. One of the towers is a rocket."

/** The city in layers, from far to near, then the same city at night. */
export function City() {
  return (
    <>
      <img className={styles.layer} data-part="city-far" src="/art/city-far.webp" alt={cityAlt} />
      <img className={styles.layer} data-part="city-mid" src="/art/city-mid.webp" alt="" />
      <div className={styles.layer} data-part="city-roof">
        <img src="/art/city-roof.webp" alt="" />
        <img className={styles.stand} src="/art/rocket.webp" alt="" />
      </div>
      <div className={styles.night} data-part="night" />
      <img className={styles.layer} data-part="lights-far" src="/art/lights-far.webp" alt="" fetchPriority="low" />
      <img className={styles.layer} data-part="lights-mid" src="/art/lights-mid.webp" alt="" fetchPriority="low" />
      <canvas className={styles.ink} data-part="ink-front" />
    </>
  )
}
