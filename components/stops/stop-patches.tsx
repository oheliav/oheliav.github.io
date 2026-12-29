"use client"

import { useState } from "react"
import { PatchButton, PatchLink } from "@/components/project-patches/patch-button"
import { ProjectCaption } from "@/components/project-patches/project-caption"
import { projects, type ProjectId } from "@/content/projects"
import styles from "./stop-patches.module.css"

/** One patch links to its project. More than one can be picked to read about. */
export function StopPatches({ ids }: { ids: ProjectId[] }) {
  const [selected, setSelected] = useState(ids[0])

  if (ids.length === 1) {
    return (
      <div className={styles.single}>
        <PatchLink project={projects[ids[0]]} />
      </div>
    )
  }

  return (
    <>
      <div className={styles.group}>
        {ids.map((id) => (
          <PatchButton key={id} project={projects[id]} selected={id === selected} onSelect={() => setSelected(id)} />
        ))}
      </div>
      <div className={styles.caption}>
        <ProjectCaption project={projects[selected]} />
      </div>
    </>
  )
}
