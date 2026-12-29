import styles from "./rocket.module.css"

const sketches = [1, 2, 3]

/** A line drawing that gets painted from the bottom up. */
export function Rocket() {
  return (
    <div className={styles.rocket} data-part="rocket">
      {sketches.map((n) => (
        <img key={n} data-part="rocket-sketch" src={`/art/rocket-lines-${n}.webp`} alt="" />
      ))}
      <img data-part="rocket-painted" src="/art/rocket.webp" alt="" />
    </div>
  )
}
