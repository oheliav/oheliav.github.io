import type { ProjectId } from "./projects"

export type Stop = {
  when: string
  name: string
  role: string
  text: string
  /** Opens on click. */
  more?: { label: string; text: string }
  /** Patches shown at this stop. */
  projects?: ProjectId[]
  /** What floats by at this stop. */
  scenery?: "satellite" | "moon"
}

/** Sorted by end date. Add or remove one and the scroll length follows. */
export const stops: Stop[] = [
  {
    when: "2021 to 2022, Haifa",
    name: "TechLift 8200",
    role: "Cybersecurity and Python instructor, part time",
    text: "Taught a class of 19 teenagers from underserved areas, with two teaching fellows. It was the pilot year of the program, run with the 8200 Alumni Association.",
    more: {
      label: "What it was for",
      text: "Getting them ready for military service, and for the highly selective application process of Unit 8200 and other technology units. We covered cybersecurity, Python and some of its libraries.",
    },
  },
  {
    when: "2023",
    name: "RacePace",
    role: "Software engineer intern",
    text: "First engineer on an AI race-training platform. About 1,200 athletes used it.",
    more: {
      label: "What I built",
      text: "The whole product, from data to screen, and the model that predicts race pace. Its average error was 4.21%.",
    },
    projects: ["racepace"],
  },
  {
    when: "2021 to 2025",
    name: "The Open University",
    role: "BSc in computer science",
    text: "GPA 3.78 out of 4.0. I also represented international students on the student council, 2022 to 2023.",
    projects: ["assembler", "taxi", "malware"],
  },
  {
    when: "2023 to now, New York",
    name: "Israeli Ministry of Defense",
    role: "Senior technical program manager",
    text: "Satellites, data centers and private AI.",
    scenery: "satellite",
  },
  {
    when: "2026 to 2027",
    name: "Binghamton University",
    role: "MSc in computer science, AI track",
    text: "GPA 4.0 out of 4.0. I finish in spring 2027.",
  },
  {
    when: "2026 to now",
    name: "Global Health Impact",
    role: "Software engineer intern",
    text: "I rebuilt their home page, and I ship features in Next.js and TypeScript.",
    scenery: "moon",
  },
]
