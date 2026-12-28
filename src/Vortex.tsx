import { useLayoutEffect, useRef } from 'react'
import { bloom, prism, ribbon, weave } from './Optics'

function ease(value: number) {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}

export default function Vortex({ onChapter }: { onChapter: (index: number) => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    const page = canvas.parentElement!
    const links = document.querySelectorAll<HTMLAnchorElement>('.dock a')
    const letter = page.querySelector<SVGElement>('.studio')!
    const profile = page.querySelector<HTMLElement>('.profile')!
    const cards = page.querySelectorAll<HTMLElement>('.project')
    const topics = Array.from(profile.querySelectorAll('button'))
    const fibres = profile.querySelector('canvas')!
    const ink = fibres.getContext('2d')
    const title = page.querySelector('h1')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const sections = ['hero', 'about', 'projects', 'contact'].map(id => document.getElementById(id)!)
    const stops = ['.grip', '.anchor', '.endpoint'].map(selector => page.querySelector(selector)!)
    const paths = [0, 1].map(() => document.createElementNS('http://www.w3.org/2000/svg', 'path'))
    let lengths: number[], sizes: number[], starts: number[], gripX = 0, compact = false
    let frame = 0, active = -1, finished = false, radius = 0, last = 0
    let hover = 0, open = 0, gaze = 0, angle = 0, timer = 0

    let pin = 0, manual = 0, progress = 0, painted = -1, chapter = -1

    function select(event: MouseEvent) {
      manual = topics.indexOf(event.currentTarget as HTMLButtonElement)
      if (pin) window.scrollTo({ top: starts[1] + pin * manual / 2, behavior: 'instant' })
      queue()
    }

    function study(y: number, dt: number) {
      const goal = pin ? Math.min(2, Math.max(0, 2 * (y - starts[1]) / pin)) : manual
      // Hold the drawing at each reading stop, then accelerate through the join.
      const settled = reduce.matches || Math.abs(goal - progress) < .005
      progress = settled ? goal : goal + (progress - goal) * Math.exp(-dt / 120)
      if (!settled) queue()
      const step = Math.round(progress)
      if (step !== chapter) {
        chapter = step
        onChapter(step)
      }
      const time = ease((progress - .14) / .72) + ease((progress - 1.14) / .72)
      if (time === painted || y < starts[1] - innerHeight * .94 || y > starts[2]) return
      painted = time
      letter.style.setProperty('--letter', String(1 - ease(time * 1.7)))
      letter.style.setProperty('--stack', String(1 - ease(Math.abs(time - 1) * 1.7)))
      letter.style.setProperty('--turn', String(time - 1))
      letter.style.setProperty('--award', String(ease((time - 1.4) / .6)))
      if (ink) weave(ink, time)
    }

    function draw(now: number) {
      frame = 0
      const y = window.scrollY
      const current = starts.filter(top => top <= y + innerHeight * .5).length - 1
      if (current !== active) {
        active = current
        links.forEach(link => {
          if (link.hash === '#' + sections[active]?.id) link.setAttribute('aria-current', 'location')
          else link.removeAttribute('aria-current')
        })
      }
      const elapsed = Math.min(now - last, 48)
      last = now
      study(y, elapsed)
      if (reduce.matches || (finished && y >= starts[2])) return
      finished = y >= starts[2]
      const i = y < starts[1] ? 0 : 1
      const end = starts[i + 1]
      const u = Math.min(1, 1 + (y - end) / Math.min(end - starts[i] - (i ? pin : 0), innerHeight))
      sections[0].style.setProperty('--push', String(ease(y / starts[1] * 1.6)))
      cards.forEach((card, j) => card.style.setProperty('--rise', String(i ? 1 - ease((u - .4 - j * .065) / .45) : 1)))
      if (!ctx) return
      const t = ease(i ? u + u * (1 - u) * .45 : u)
      const path = paths[i]
      const length = lengths[i]
      const pos = path.getPointAtLength(t * length)
      pos.y += Math.max(0, Math.min(pin, y - starts[1]))
      open = hover ? Math.min(1, open + elapsed / 850) : Math.max(0, open - elapsed / 540)
      angle += (gaze - angle) * (1 - Math.exp(-elapsed / 130))
      const flight = Math.sin(t * Math.PI)
      const spread = ease(open) * (1 - ease(t * 4))
      const side = sizes[i] + (sizes[i+1] - sizes[i]) * t
      const clearance = i && compact ? ease((pos.y - starts[2] + 58) / 90) : 1
      const face = side + Math.min(radius * .117, 44) * flight * clearance
      const twist = (i ? -1 : 1) * t * Math.PI + angle * spread * .04
      canvas.style.opacity = String(i ? 1 - ease(progress * 1.6) * (1 - ease(6 * t)) : 1)
      canvas.style.transform = 'translate3d(' + (pos.x-radius) + 'px,' + (pos.y-radius) + 'px,0)'
      letter.style.setProperty('--trace', String(i ? 1 : ease((t - .18) / .72)))
      sections[0].style.setProperty('--bloom', String(spread))
      ctx.clearRect(-radius, -radius, 2 * radius, 2 * radius)
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      if (spread > .001) bloom(ctx, radius * .89 * spread, spread, angle, pos.x)
      if (flight > .001) {
        const distance = Math.min(length * t, radius * .86 * Math.sqrt(flight))
        const tail = Array.from({length: 53}, (_, j) => {
          const p = path.getPointAtLength(length * t - j / 52 * distance)
          return { x: p.x - pos.x, y: p.y - pos.y }
        })
        ribbon(ctx, tail, Math.sqrt(flight), twist * 2, radius * .14 * flight * (.16 + .84 * clearance))
      }
      prism(ctx, face, flight, twist, spread)
      ctx.restore()
      if (hover !== open || (hover && Math.abs(gaze - angle) > .002)) queue()
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function measure() {
      finished = false
      const height = profile.offsetHeight
      sections[1].classList.toggle('pinned', !reduce.matches && height <= innerHeight + 1)
      pin = sections[1].offsetHeight - height
      const root = page.getBoundingClientRect()
      const width = Math.round(fibres.clientWidth * Math.min(devicePixelRatio, 1.6))
      if (width !== fibres.width || painted < 0) {
        fibres.width = width
        fibres.height = Math.round(width * 460 / 600)
        ink?.setTransform(width/600, 0, 0, width/600, 0, 0)
      }
      painted = -1
      starts = sections.map(section => section.getBoundingClientRect().top + scrollY)
      if (!ctx || reduce.matches) {
        letter.style.removeProperty('--trace')
        sections[0].style.removeProperty('--bloom')
        open = hover = 0
        queue()
        return
      }
      const boxes = stops.map(stop => stop.getBoundingClientRect())
      const x = boxes.map(box => box.left - root.left + box.width / 2)
      const y = boxes.map(box => box.top - root.top + box.height / 2)
      // Convert the current sticky coordinates back to the unpinned path.
      y[1] -= profile.getBoundingClientRect().top - sections[1].getBoundingClientRect().top
      y[2] -= pin
      sizes = boxes.map(box => box.width)
      gripX = x[0]
      compact = root.width < 761 || matchMedia('(max-aspect-ratio: 4/5)').matches
      radius = Math.round(Math.min(420, innerHeight * .46, Math.max(168, root.width * .27)))
      const pixels = Math.round(2 * radius * Math.min(1.75, devicePixelRatio))
      canvas.width = canvas.height = pixels
      canvas.style.width = canvas.style.height = radius * 2 + 'px'
      ctx.setTransform(pixels/(2*radius), 0, 0, pixels/(2*radius), pixels/2, pixels/2)
      const edge = root.width - (compact ? 11 : root.width * .054)
      const bend = Math.min(innerHeight * .32, root.width * .2)
      paths[0].setAttribute('d', `M${x[0]},${y[0]} C${x[0]},${y[0]+bend} ${x[1]+bend},${y[1]-bend} ${x[1]},${y[1]}`)
      const space = compact ? Math.min(120, innerHeight * .14) : innerHeight * .36
      const curl = root.width * (compact ? .48 : .62)
      const low = y[2] - space
      paths[1].setAttribute('d', `M${x[1]},${y[1]} C${edge},${y[1]-bend*.42} ${edge},${y[1]+bend*.36} ${edge},${y[1]+bend}
        V${low} C${edge},${low+space*.64} ${curl},${low+space*.12} ${curl},${low+space*.47}
        S${x[2]-bend*.57},${y[2]} ${x[2]},${y[2]}`)
      lengths = paths.map(path => path.getTotalLength())
      queue()
    }
    function leave() {
      clearTimeout(timer)
      hover = 0
      queue()
    }
    function exit(event: PointerEvent) {
      if (event.pointerType === 'mouse') leave()
    }
    function move(event: PointerEvent) {
      if (!ctx || reduce.matches || !gripX || scrollY > starts[1] * .13) return
      const touch = event.pointerType !== 'mouse'
      if (touch && event.type !== 'pointerdown') return
      const x = event.clientX, y = event.pageY
      const onTitle = event.target === title
      const onArm = x > gripX - radius * .33 && y > starts[1] * .2
      if ((!onTitle && !onArm) || (event.target as Element).closest('a')) return leave()
      if (onTitle) {
        const rect = title.getBoundingClientRect()
        title.style.setProperty('--spot', x - rect.left + 'px')
      }
      gaze = x / innerWidth * 2 - 1 + (y / starts[1] - .5) * .65
      hover = 1
      clearTimeout(timer)
      if (touch) timer = window.setTimeout(leave, 1750)
      queue()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(page)
    observer.observe(profile)
    topics.forEach(button => button.addEventListener('click', select))
    observer.observe(stops[2].parentElement!)
    measure()
    sections[0].addEventListener('pointermove', move)
    sections[0].addEventListener('pointerdown', move)
    sections[0].addEventListener('pointerleave', exit)
    window.addEventListener('scroll', leave, { passive: true })
    reduce.addEventListener('change', measure)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      observer.disconnect()
      topics.forEach(button => button.removeEventListener('click', select))
      links.forEach(link => link.removeAttribute('aria-current'))
      sections[0].removeEventListener('pointermove', move)
      sections[0].removeEventListener('pointerdown', move)
      sections[0].removeEventListener('pointerleave', exit)
      window.removeEventListener('scroll', leave)
      reduce.removeEventListener('change', measure)
    }
  }, [onChapter])
  return <canvas className="vortex" ref={ref} aria-hidden="true" />
}
