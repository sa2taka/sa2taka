import '../styles/main.css'
import { moveEyes } from './eyes'

// The page is complete without the script, so the first paint goes ahead of it.
requestAnimationFrame(() => setTimeout(moveEyes))
