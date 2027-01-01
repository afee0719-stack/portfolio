import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'

type Project = { id: string; short: string; cover: string; views: { image: string }[] }

export default function ProjectFan({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<'idle' | 'open' | 'closed'>('idle')
  const open = phase === 'open'

  useEffect(() => {
    const hub = root.current!
    const key = hub.querySelector('button')!
    const title = document.getElementById('direction')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let timer = 0, pinned = false

    function close() {
      clearTimeout(timer)
      pinned = false
      setPhase(current => current === 'idle' ? current : 'closed')
      window.removeEventListener('scroll', close)
    }
    function reveal() {
      setPhase('open')
      window.addEventListener('scroll', close, { once: true, passive: true })
    }
    function enter(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || pinned) return
      clearTimeout(timer)
      if (event.target === key) timer = window.setTimeout(reveal, 130)
    }
    function leave(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || pinned) return
      clearTimeout(timer)
      timer = window.setTimeout(close, 360)
    }
    function track(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || reduce.matches) return
      const rect = title.getBoundingClientRect()
      title.style.setProperty('--spot', (event.clientX - rect.left) / rect.width * 100 + '%')
      if (pinned || key.getAttribute('aria-expanded') === 'true') return
      clearTimeout(timer)
      timer = window.setTimeout(reveal, 450)
    }
    function toggle() {
      if (key.getAttribute('aria-expanded') === 'true') return close()
      clearTimeout(timer)
      pinned = true
      reveal()
    }
    function outside(event: PointerEvent) {
      if (!(event.target as Element).closest('.trigger,.project-fan a')) close()
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (hub.contains(document.activeElement)) key.focus({ preventScroll: true })
      close()
    }
    const events = new AbortController()
    const options = { signal: events.signal }
    key.addEventListener('click', toggle, options)
    key.addEventListener('pointerenter', enter, options)
    hub.addEventListener('pointerenter', enter, options)
    hub.addEventListener('pointerleave', leave, options)
    hub.addEventListener('focusout', event => {
      if (!hub.contains(event.relatedTarget as Node | null)) close()
    }, options)
    title.addEventListener('pointerenter', enter, options)
    title.addEventListener('pointerleave', leave, options)
    title.addEventListener('pointermove', track, options)
    document.addEventListener('pointerdown', outside, options)
    document.addEventListener('keydown', escape, options)
    window.addEventListener('blur', close, options)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', close)
      events.abort()
    }
  }, [])

  return (
    <div className="project-hub" ref={root}>
      <button className="trigger" aria-expanded={open} aria-controls="hero-projects">
        <Plus /><span>项目速览</span>
      </button>
      <nav className="project-fan" id="hero-projects" aria-label="直达项目" inert={!open}>
        {projects.map(project =>
          <ProjectLink key={project.id} project={project} ready={phase !== 'idle'} />
        )}
      </nav>
    </div>
  )
}

function ProjectLink({ project, ready }: { project: Project; ready: boolean }) {
  const [inspect, setInspect] = useState(false)
  const { id, short, cover, views } = project
  return (
    <a href={'./cases/' + id + '/index.html'} onFocus={() => setInspect(true)}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setInspect(true) }}>
      <div>
        <img src={ready ? (id === 'pocket' ? cover : views[0].image) : undefined} alt="" draggable="false" />
        <img className="detail" src={inspect ? views[views.length - 1].image : undefined} alt="" draggable="false" />
      </div>
      <span>{short}<ArrowUpRight /></span>
    </a>
  )
}
