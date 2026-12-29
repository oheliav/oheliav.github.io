/** Parts of the page are found by their data-part name, so styles can change freely. */
export const part = <T extends Element = HTMLElement>(root: ParentNode, name: string) => {
  const found = root.querySelector<T & Element>(`[data-part="${name}"]`)
  if (!found) throw new Error(`Scene part "${name}" is missing`)
  return found as T
}

export const parts = (root: ParentNode, name: string) => [
  ...root.querySelectorAll<HTMLElement>(`[data-part="${name}"]`),
]

type Styled = HTMLElement | SVGElement

export const place = (element: Styled, x: number, y: number, extra = "") => {
  element.style.transform = `translate3d(${x}px, ${y}px, 0) ${extra}`
}

export const show = (element: Styled, visible: boolean) => {
  element.style.visibility = visible ? "visible" : "hidden"
}

export const fade = (element: Styled, opacity: number) => {
  element.style.opacity = String(opacity)
}
