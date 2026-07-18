import type { Project } from '../data/projects'
import { projects } from '../data/projects'
import term from '../styles/terminal.module.css'
import styles from './Works.module.css'

function FeaturedWork({ project }: { project: Project }) {
  return (
    <a className={styles.featured} href={project.href} target="_blank" rel="noopener noreferrer">
      <span className={styles.featuredTag}>main</span>
      <span className={styles.featuredName}>
        {project.name}
        <span className={styles.host}>.sa2taka.com</span>
      </span>
      <span className={styles.featuredDesc}>{project.description}</span>
      <span className={styles.featuredGo}>
        開く <span className={styles.arrow} aria-hidden="true">→</span>
      </span>
    </a>
  )
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className={styles.work}>
      <a className={styles.link} href={project.href} target="_blank" rel="noopener noreferrer">
        <span className={styles.name}>
          {project.name}
          <span className={styles.host}>.sa2taka.com</span>
        </span>
        <span className={styles.desc}>{project.description}</span>
        <span className={styles.arrow} aria-hidden="true">→</span>
      </a>
    </li>
  )
}

export function Works({ active }: { active: boolean }) {
  const featured = projects.find((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)
  const headingClass = [styles.heading, term.command, active && term.active]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={styles.works} id="works" aria-labelledby="works-heading">
      <h2 className={headingClass} id="works-heading">
        <span className={term.promptSigil}>%</span> ls ~/works
        <span className={term.cursor} aria-hidden="true" />
      </h2>

      {featured && <FeaturedWork project={featured} />}

      <ul className={styles.list}>
        {rest.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </ul>
    </section>
  )
}
