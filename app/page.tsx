import { City, Scenery, Sky } from "@/components/backdrop/backdrop"
import { Cursor } from "@/components/cursor/cursor"
import { Ending } from "@/components/ending/ending"
import { Header } from "@/components/header/header"
import { Hero, StandNote, TowerNotes } from "@/components/hero/hero"
import { Rocket } from "@/components/rocket/rocket"
import { Scene } from "@/components/scene/scene"
import { Stops } from "@/components/stops/stops"
import { Work } from "@/components/work/work"

/** Inside Scene, order is depth: first is farthest away. */
export default function Home() {
  return (
    <>
      <Header />
      <Scene>
        <Sky />
        <Scenery />
        <Hero />
        <City />
        <Rocket />
        <TowerNotes />
        <Stops />
        <Work />
        <StandNote />
        <Ending />
      </Scene>
      <Cursor />
      <noscript>
        <link rel="stylesheet" href="/no-script.css" />
      </noscript>
    </>
  )
}
