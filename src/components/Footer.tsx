import { profile } from '../data/profile'

export function Footer() {
  return <footer className="footer">© {profile.name}</footer>
}
