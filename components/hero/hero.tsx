import { person } from "@/content/site"
import { Note } from "./note"
import styles from "./hero.module.css"

export function Hero() {
  const [first, second] = person.title
  return (
    <div className={styles.hero} data-part="name">
      <p className={styles.title}>
        {first} <br />
        {second}
      </p>
      <h1 className={styles.name}>
        {person.firstName} <br />
        {person.lastName}
      </h1>
    </div>
  )
}

/** Hand notes on the picture. They move with the roof. */
export function TowerNotes() {
  return (
    <div className={styles.notes} data-part="tower-notes">
      <Note className={styles.rocketNote} arrow="M58 6Q26-2 4 24M4 24l3-15M4 24l15-3">
        not a water tower
      </Note>
      <Note className={styles.towerNote} arrow="M4 3Q34 20 42 56M42 56l5-15M42 56L30 45">
        water tower
      </Note>
    </div>
  )
}

export function StandNote() {
  return (
    <div className={styles.notes} data-part="stand-note">
      <Note className={styles.standNote} arrow="M2 6Q34-2 56 24M56 24l-3-15M56 24l-15-3">
        back soon
      </Note>
    </div>
  )
}
