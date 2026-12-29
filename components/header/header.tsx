import { GitHubIcon, LinkedInIcon } from "@/components/icons"
import { person } from "@/content/site"
import styles from "./header.module.css"

const sections = [
  { href: "#path", label: "Path" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
]

export function Header() {
  return (
    <header className={styles.header}>
      {sections.map(({ href, label }) => (
        <a key={href} className={styles.section} href={href}>
          {label}
        </a>
      ))}
      <a href={person.github} aria-label="GitHub">
        <GitHubIcon />
      </a>
      <a href={person.linkedin} aria-label="LinkedIn">
        <LinkedInIcon />
      </a>
    </header>
  )
}
