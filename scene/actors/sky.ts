import { fade, part, place } from "../dom"
import { mix, ramp } from "../math"
import { TURN } from "../timeline"
import type { Actor } from "../types"

export function sky(root: HTMLElement): Actor {
  const paper = part(root, "sky")
  const space = part(root, "space")

  return ({ scroll, skyDrop, returning }, { height }) => {
    // The paper is three screens tall and mirrored, so it repeats every two.
    place(paper, 0, (skyDrop * 0.42) % (2 * height))
    const nearHome = returning ? ramp(TURN, TURN + 0.45, scroll) : 0
    fade(space, ramp(1.4, 4.6, scroll) * mix(0.74, 0.28, nearHome))
  }
}
