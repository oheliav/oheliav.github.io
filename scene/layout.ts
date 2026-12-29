import type { Layout } from "./types"

/** Where the rocket's middle sits in the city picture, from 0 to 1. */
const ROCKET_CENTER = 0.789
const CITY_RATIO = 16 / 9

export function measure(view: HTMLElement): Layout {
  const width = view.clientWidth
  const height = view.clientHeight
  const portrait = width < height

  const cityWidth = portrait ? height * 0.8 * CITY_RATIO : Math.max(width, height * CITY_RATIO)
  const cityHeight = cityWidth / CITY_RATIO

  return {
    width,
    height,
    portrait,
    city: {
      width: cityWidth,
      height: cityHeight,
      // On a phone, keep the rocket in view. On a wide screen, keep the city centered.
      x: portrait ? width * 0.66 - cityWidth * ROCKET_CENTER : (width - cityWidth) / 2,
      y: height - cityHeight + (portrait ? 0 : (cityHeight - height) * 0.35),
    },
  }
}
