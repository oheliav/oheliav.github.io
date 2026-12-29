/** Sizes that only change when the window does. */
export type Layout = {
  /** The visible area. */
  width: number
  height: number
  portrait: boolean
  /** The drawn city. It is always 16 by 9 and covers the visible area. */
  city: { x: number; y: number; width: number; height: number }
}

/** Everything that changes from one picture to the next. */
export type Frame = {
  /** Milliseconds, for idle movement. */
  time: number
  /** Milliseconds since the scene started, for the opening. */
  age: number
  /** Screens scrolled. See timeline.ts. */
  scroll: number
  /** How far the city has dropped below its starting place, in pixels. */
  drop: number
  /** How far the sky has moved, in pixels. */
  skyDrop: number
  /** True on the way home, after the rocket has left. */
  returning: boolean
  /** Mouse position from -1 to 1. Zero when motion is reduced. */
  mouse: { x: number; y: number }
  /** The visitor asked for less motion. */
  calm: boolean
}

/** One thing in the scene. */
export type Actor = (frame: Frame, layout: Layout) => void
