/** Strong curves from the animation standards. Durations are seconds. */
export const easeOut: [number, number, number, number] = [0.23, 1, 0.32, 1]

export const easeInOut: [number, number, number, number] = [0.77, 0, 0.175, 1]

export function enter(delay = 0) {
  return { duration: 0.28, ease: easeOut, delay }
}

export function pose(reduce: boolean, hidden: boolean) {
  if (reduce) {
    return hidden
      ? { opacity: 0, transform: "none" }
      : { opacity: 1, transform: "none" }
  }

  return hidden
    ? { opacity: 0, transform: "translateY(20px)" }
    : { opacity: 1, transform: "translateY(0px)" }
}

export function slidePose(
  reduce: boolean,
  hidden: boolean,
  from: "left" | "right",
) {
  if (reduce) return pose(true, hidden)

  const shift = from === "right" ? "translateX(40px)" : "translateX(-40px)"
  return hidden
    ? { opacity: 0, transform: shift }
    : { opacity: 1, transform: "translateX(0px)" }
}
