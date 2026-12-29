import styles from "./note.module.css"

type Props = { children: string; arrow: string; className: string }

/** A few hand-written words with an arrow. The class name says where both go. */
export function Note({ children, arrow, className }: Props) {
  return (
    <div className={className}>
      <span className={styles.words}>{children}</span>
      <svg className={styles.arrow} viewBox="0 0 60 60" aria-hidden="true">
        <path d={arrow} />
      </svg>
    </div>
  )
}
