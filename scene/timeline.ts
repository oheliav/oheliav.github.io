import { stops } from "@/content/stops"

/** Places on the page, in screens scrolled from the top. */
export const IGNITION = 0.62
export const LIFTOFF = 0.85
export const FIRST_STOP = 2.3
export const STOP_GAP = 1.25

export const stopAt = (index: number) => FIRST_STOP + STOP_GAP * index

/** All patches together. */
export const WORK = stopAt(stops.length - 1) + 1.6
/** The rocket is gone and the view starts back down. */
export const TURN = WORK + 0.4
/** Back on the roof, at night. The page ends here. */
export const HOME = WORK + 1.75
