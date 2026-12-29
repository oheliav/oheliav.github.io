import { ArrowIcon, GitHubIcon, LinkedInIcon } from "@/components/icons"
import { person } from "@/content/site"
import { Clock } from "./clock"
import styles from "./ending.module.css"

export function Ending() {
  return (
    <div className={styles.ending} data-part="ending">
      <a className={styles.collaborate} data-part="collaborate" href={`mailto:${person.email}`}>
        <span>Let’s Collaborate</span>
        <ArrowIcon />
      </a>
      <footer className={styles.footer} data-part="footer">
        <Clock />
        <nav className={styles.links} aria-label="Profiles">
          <a href={person.github} aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href={person.linkedin} aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
        </nav>
        <p className={styles.place}>
          {person.firstName} {person.lastName}, {person.location}
        </p>
      </footer>
    </div>
  )
}
