"use client"

import { useState, type CSSProperties } from "react"
import { PatchButton } from "@/components/project-patches/patch-button"
import { ProjectCaption } from "@/components/project-patches/project-caption"
import { projectOrder, projects } from "@/content/projects"
import styles from "./work.module.css"

const count = projectOrder.length

/** How many patches go in a row. The size follows, so new projects fit by themselves. */
const wide = count > 5 ? Math.ceil(count / 2) : count
const tall = count > 4 ? 3 : 2
const grid = {
  "--wide-columns": wide,
  "--wide-rows": Math.ceil(count / wide),
  "--tall-columns": tall,
  "--tall-rows": Math.ceil(count / tall),
} as CSSProperties

export function Work() {
  const [selected, setSelected] = useState(projectOrder[0])

  return (
    <section className={styles.work} data-part="work">
      <h2 className="poster-title" data-part="work-words">
        Things I built
      </h2>
      <div className={styles.patches} style={grid}>
        {projectOrder.map((id) => (
          <div key={id} className={styles.cell}>
            <div className={styles.patch} data-part="work-patch">
              <PatchButton project={projects[id]} selected={id === selected} onSelect={() => setSelected(id)} />
            </div>
          </div>
        ))}
      </div>
      <div data-part="work-words">
        <ProjectCaption project={projects[selected]} />
      </div>
    </section>
  )
}
