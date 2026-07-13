import type { CSSProperties } from 'react'
import type { Project } from '../data/projects'
import { projects } from '../data/projects'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useInView } from '../hooks/useInView'

function revealClass(animate: boolean, inView: boolean): string {
  if (!animate) return ''
  return inView ? 'reveal is-in' : 'reveal'
}

function FeaturedWork({ project, animate }: { project: Project; animate: boolean }) {
  const { ref, inView } = useInView<HTMLAnchorElement>()

  return (
    <a
      ref={ref}
      className={`featured ${revealClass(animate, inView)}`}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="featured__tag">main</span>
      <span className="featured__name">
        {project.name}
        <span className="host">.sa2taka.com</span>
      </span>
      <span className="featured__desc">{project.description}</span>
      <span className="featured__go">
        開く <span className="arrow" aria-hidden="true">→</span>
      </span>
    </a>
  )
}

function ProjectRow({
  project,
  index,
  animate,
}: {
  project: Project
  index: number
  animate: boolean
}) {
  const { ref, inView } = useInView<HTMLLIElement>()
  const style = animate ? ({ '--i': index } as CSSProperties) : undefined

  return (
    <li ref={ref} className={`work ${revealClass(animate, inView)}`} style={style}>
      <a className="work__link" href={project.href} target="_blank" rel="noopener noreferrer">
        <span className="work__name">
          {project.name}
          <span className="host">.sa2taka.com</span>
        </span>
        <span className="work__desc">{project.description}</span>
        <span className="arrow" aria-hidden="true">→</span>
      </a>
    </li>
  )
}

export function Works() {
  const reduced = usePrefersReducedMotion()
  const animate = !reduced
  const featured = projects.find((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)

  return (
    <section className="works" id="works" aria-labelledby="works-heading">
      <h2 className="section-heading" id="works-heading">
        <span className="prompt-sigil">$</span> ls ~/works
      </h2>

      {featured && <FeaturedWork project={featured} animate={animate} />}

      <ul className="work-list">
        {rest.map((project, index) => (
          <ProjectRow key={project.slug} project={project} index={index} animate={animate} />
        ))}
      </ul>
    </section>
  )
}
