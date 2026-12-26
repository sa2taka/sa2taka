import type { Link } from '../data/links'

/** The address without the scheme, with the name of the work picked out. */
function Address({ name, href }: Link) {
  const address = href.replace('https://', '')
  const [before, after] = address.split(name)

  return (
    <>
      {before}
      <b>{name}</b>
      {after}
    </>
  )
}

type LinkListProps = {
  id: string
  title: string
  links: Link[]
}

export function LinkList({ id, title, links }: LinkListProps) {
  return (
    <section className="links" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>
              <Address {...link} />
            </a>
            <p>{link.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
