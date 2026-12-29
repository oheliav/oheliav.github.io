import { stops } from "@/content/stops"
import { StopCard } from "./stop-card"

export function Stops() {
  return stops.map((stop) => <StopCard key={stop.name} stop={stop} />)
}
