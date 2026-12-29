import type { Project } from "@/content/projects"
import styles from "./patch-button.module.css"

type Props = { project: Project; selected: boolean; onSelect: () => void }

export function PatchButton({ project, selected, onSelect }: Props) {
  return (
    <button
      className={styles.patch}
      type="button"
      aria-label={project.name}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <img src={project.patch} alt="" width={600} height={600} fetchPriority="low" />
    </button>
  )
}

/** For a stop with one project: its patch goes straight to it. */
export function PatchLink({ project }: { project: Project }) {
  return (
    <a
      className={styles.patch}
      href={project.link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.name}: ${project.link.label}`}
    >
      <img src={project.patch} alt="" width={600} height={600} fetchPriority="low" />
    </a>
  )
}
