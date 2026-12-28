import { EYES, EYES_BOX } from '../geometry'

/** How much scrolling the eyes take to slide along the top bar, if the page is long enough. */
const SLIDE_DISTANCE = 220
/** Free space the eyes need next to the site name to enter the bar right above the portrait. */
const CLEARANCE = 24

/** How far a pupil can travel before it touches the outline, in icon px. */
const REACH = { x: 3.6, y: 4 }
/** Distance from the eye, in icon px, at which the pupil is fully turned. */
const FULL_TURN = 16
/** Time constant of the easing: smaller follows more tightly. */
const EASE_MS = 90
/** A finger leaves no cursor behind, so look ahead again after a while. */
const TOUCH_HOLD_MS = 2500
/** Shortest time between two blinks. */
const BLINK_EVERY_MS = 5000

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

const clamp = (value: number) => Math.min(Math.max(value, 0), 1)
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount

const portrait = document.querySelector<SVGSVGElement>('[data-portrait]')!
const eyes = portrait.querySelector<SVGGElement>('[data-eyes]')!

/** Where the eyes belong in the portrait, whether or not they are there. */
function placeInPortrait() {
  // From icon px to the screen, wherever the drawing sits in its box.
  const { a: unit, e, f } = portrait.getScreenCTM()!
  return { left: e + EYES_BOX.x * unit, top: f + EYES_BOX.y * unit, unit }
}

/**
 * Until the page scrolls the eyes are just a part of the portrait, so they show up with
 * it however the page was opened, even if this script never runs.
 */
export function wakeEyes() {
  const onScroll = () => {
    if (!scrollY) return
    removeEventListener('scroll', onScroll)
    removeEventListener('pageshow', onScroll)
    leavePortrait()
  }
  addEventListener('scroll', onScroll, { passive: true })
  // A reload may open the page further down without a scroll event.
  addEventListener('pageshow', onScroll)
  followPointer()
}

/**
 * Takes the eyes out of the portrait and puts them in a zero-height sticky line of
 * their own. The line starts level with the face and sticks in the top bar, so the
 * browser does the vertical travel and the eyes never lag behind the page.
 */
function leavePortrait() {
  const slot = document.querySelector<HTMLElement>('[data-eyes-slot]')!
  const brand = document.querySelector<HTMLElement>('[data-brand]')!
  const bar = brand.closest('header')!

  const line = document.createElement('div')
  line.className = 'eyes-line'
  line.ariaHidden = 'true'
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', `0 0 ${EYES_BOX.width} ${EYES_BOX.height}`)
  line.append(svg)

  // Sized and placed before it enters the page, so that nothing is seen to move.
  dock(line, svg, slot, brand, bar)
  svg.append(eyes)
  bar.after(line)
}

/**
 * Moves the eyes to the top bar while the page scrolls: up into the bar, shrinking,
 * and then along it to the slot. Where the site name is in the way, as on a phone,
 * they drift towards the slot while going up instead. On a page too short to scroll
 * the face away they stay in it.
 */
function dock(
  line: HTMLElement,
  svg: SVGSVGElement,
  slot: HTMLElement,
  brand: HTMLElement,
  bar: HTMLElement,
) {
  let start = { x: 0, y: 0, width: 1 }
  let end = { x: 0, y: 0, width: 1 }
  let slideDistance = 0
  let docks = false
  let last = ''

  const place = () => {
    const distance = start.y - end.y
    const rise = docks ? clamp(scrollY / distance) : 0
    const slide = slideDistance ? clamp((scrollY - distance) / slideDistance) : rise
    // With less motion they are either in the portrait or in the slot.
    const left = reducedMotion ? Math.floor(rise) : rise
    const docked = reducedMotion ? left : slide

    const width = mix(start.width, end.width, left)
    const above = start.x + (start.width - width) / 2
    const x = mix(above, end.x, docked * docked * (3 - 2 * docked))
    const transform = `translateX(${x.toFixed(1)}px) scale(${(width / start.width).toFixed(4)})`
    if (transform === last) return
    // Without the way there, they open their eyes where they turn up.
    if (reducedMotion && last) openEyes()
    last = transform
    svg.style.transform = transform
    // The face stays behind and fades; `>_` and the site name make room.
    portrait.style.opacity = String(clamp(1 - left * 1.2))
    brand.style.setProperty('--docked', docked.toFixed(3))
  }

  const measure = () => {
    const { left, top, unit } = placeInPortrait()
    const target = slot.getBoundingClientRect()
    const barTop = bar.getBoundingClientRect().top
    start = { x: left, y: top + scrollY, width: EYES_BOX.width * unit }
    const height = (target.width / EYES_BOX.width) * EYES_BOX.height
    end = {
      x: target.left,
      y: target.top - barTop + (target.height - height) / 2,
      width: target.width,
    }
    const spare = document.documentElement.scrollHeight - innerHeight - (start.y - end.y)
    docks = spare >= 0
    const clear = start.x > brand.getBoundingClientRect().right + CLEARANCE
    slideDistance = docks && clear ? Math.min(SLIDE_DISTANCE, spare) : 0
    // The line follows the bar in the document, so its margins count from there.
    const offset = start.y - bar.offsetHeight
    line.style.margin = `${offset}px 0 ${-offset}px`
    line.style.top = `${end.y}px`
    svg.style.width = `${start.width}px`
    last = ''
    place()
  }

  const openEyes = () => {
    svg.animate({ opacity: [0, 1] }, 200)
    for (const pupil of svg.querySelectorAll('circle')) {
      pupil.animate({ transform: ['scaleY(.07)', 'scaleY(.07)', 'none'] }, 500)
    }
  }

  measure()
  const observer = new ResizeObserver(measure)
  observer.observe(document.body)
  observer.observe(portrait)
  addEventListener('resize', measure)
  addEventListener('scroll', place, { passive: true })
}

/** Turns the pupils towards the pointer, and blinks now and then while it moves. */
function followPointer() {
  const pupils = [...eyes.querySelectorAll<SVGGElement>('[data-pupil]')].map((element) => ({
    element,
    x: 0,
    y: 0,
    toX: 0,
    toY: 0,
  }))
  let frame = 0
  let lastTime = 0
  let lastBlink = performance.now()
  let release = 0

  const step = (time: number) => {
    const ease = 1 - Math.exp(-(time - lastTime) / EASE_MS)
    lastTime = time
    let moving = false
    for (const pupil of pupils) {
      pupil.x += (pupil.toX - pupil.x) * ease
      pupil.y += (pupil.toY - pupil.y) * ease
      pupil.element.setAttribute(
        'transform',
        `translate(${pupil.x.toFixed(2)} ${pupil.y.toFixed(2)})`,
      )
      if (Math.hypot(pupil.toX - pupil.x, pupil.toY - pupil.y) > 0.01) moving = true
    }
    frame = moving ? requestAnimationFrame(step) : 0
  }

  const start = () => {
    if (frame) return
    lastTime = performance.now()
    frame = requestAnimationFrame(step)
  }

  const lookAhead = () => {
    for (const pupil of pupils) pupil.toX = pupil.toY = 0
    start()
  }

  // Only ever a reaction to the pointer: nothing on the page moves by itself for long.
  const blink = () => {
    if (performance.now() - lastBlink < BLINK_EVERY_MS) return
    lastBlink = performance.now()
    for (const { element } of pupils) {
      element.firstElementChild!.animate({ transform: ['none', 'scaleY(.07)', 'none'] }, 260)
    }
  }

  const lookAt = (event: PointerEvent) => {
    const svg = eyes.ownerSVGElement!
    const box = svg.getBoundingClientRect()
    const { left, top, unit } =
      svg === portrait
        ? placeInPortrait()
        : { left: box.left, top: box.top, unit: box.width / EYES_BOX.width }
    pupils.forEach((pupil, index) => {
      const dx = (event.clientX - left) / unit - EYES[index].cx
      const dy = (event.clientY - top) / unit - EYES[index].cy
      const distance = Math.hypot(dx, dy) || 1
      const amount = Math.min(distance / FULL_TURN, 1) / distance
      pupil.toX = dx * amount * REACH.x
      pupil.toY = dy * amount * REACH.y
    })
    start()
    blink()

    clearTimeout(release)
    if (event.pointerType !== 'mouse') release = window.setTimeout(lookAhead, TOUCH_HOLD_MS)
  }

  addEventListener('pointermove', lookAt, { passive: true })
  addEventListener('pointerdown', lookAt, { passive: true })
  // Lifting a finger also counts as leaving; TOUCH_HOLD_MS handles that case.
  document.documentElement.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') lookAhead()
  })
}
