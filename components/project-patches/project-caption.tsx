import type { Project } from "@/content/projects"
import styles from "./project-caption.module.css"

export function ProjectCaption({ project }: { project: Project }) {
  return (
    <div className={styles.caption} aria-live="polite">
      <h3>{project.name}</h3>
      <p>{project.text}</p>
      <a className="hand-link" href={project.link.href} target="_blank" rel="noreferrer">
        {project.link.label}
      </a>
    </div>
  )
}
