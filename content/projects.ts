export type Project = {
  name: string
  /** Patch picture, 600 by 600, in public/art. */
  patch: string
  text: string
  link: { href: string; label: string }
}

/** To add a project: put its patch in public/art, add it here, and add its id to projectOrder. */
export const projects = {
  racepace: {
    name: "RacePace",
    patch: "/art/patch-racepace.webp",
    text: "An AI race-training platform. I was the first engineer on it.",
    link: { href: "https://findracepace.com", label: "Visit the site" },
  },
  assembler: {
    name: "Two Pass Assembler",
    patch: "/art/patch-assembler.webp",
    text: "Turns assembly code into machine code, in two passes. Written in C.",
    link: { href: "https://github.com/oheliav/two-pass-assembler", label: "See the code" },
  },
  taxi: {
    name: "Autonomous Taxi Fleet",
    patch: "/art/patch-taxi.webp",
    text: "Self-driving taxis in a simulator. It plans the routes, picks the taxi and predicts the arrival time.",
    link: {
      href: "https://github.com/oheliav/Intelligent-taxi-fleet---CARLA-simulator",
      label: "See the code",
    },
  },
  malware: {
    name: "Malware Detection",
    patch: "/art/patch-malware.webp",
    text: "A research seminar on machine learning and explainable AI. I also trained a model that spots phishing links and shows why.",
    link: { href: "/papers/malware-detection-seminar.pdf", label: "Read the paper" },
  },
  whiteMountain: {
    name: "White Mountain Garage Doors",
    patch: "/art/patch-white-mountain.webp",
    text: "A website for a garage door business in Colorado.",
    link: { href: "https://whitemountaingaragedoors.com", label: "Visit the site" },
  },
} satisfies Record<string, Project>

export type ProjectId = keyof typeof projects

/** The full set shown at the end of the page. */
export const projectOrder: ProjectId[] = ["racepace", "assembler", "taxi", "malware", "whiteMountain"]
