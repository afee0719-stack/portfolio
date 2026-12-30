import { useLayoutEffect, useRef } from 'react'
import { bloom } from './Optics'

// Artwork coordinates follow the lens during both the entrance and the scroll push.
export default function Vortex() {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const hero = document.getElementById('hero')!
    const title = document.getElementById('direction')!
    const key = hero.querySelector<HTMLButtonElement>('.trigger')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let target = 0, progress = 0, angle = 0, tilt = 0
    let frame = 0, last = 0, timer = 0

    function draw(now: number) {
      frame = 0
      const dt = Math.min(now - last, 48)
      last = now
      progress = target ? Math.min(1, progress + dt / 720) : Math.max(0, progress - dt / 490)
      angle += (tilt - angle) * (1 - Math.exp(-dt / 100))
      const open = progress * progress * (3 - 2 * progress)
      hero.style.setProperty('--bloom', String(open))
      ctx!.clearRect(-500, -500, 1000, 1000)
      if (open > .001) {
        ctx!.save()
        ctx!.globalCompositeOperation = 'lighter'
        bloom(ctx!, 463 * open, open, angle, 500)
        ctx!.restore()
      }
      if (progress !== target || (target && Math.abs(tilt - angle) > .003)) queue()
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function release() {
      clearTimeout(timer)
      target = 0
      if (progress || frame) queue()
    }
    function move(e: PointerEvent) {
      if (reduced.matches || (e.pointerType !== 'mouse' && e.type !== 'pointerdown')) return
      const el = e.target as Element
      if (el.closest('a')) return release()
      const box = key.getBoundingClientRect()
      const x = (e.clientX - box.left) / box.width - .5
      const y = (e.clientY - box.top) / box.height - .5
      if (el !== title && Math.hypot(x,y) > 1.62) return release()
      if (el === title) {
        const rect = title.getBoundingClientRect()
        title.style.setProperty('--spot', (e.clientX - rect.left) / rect.width * 100 + '%')
      }
      tilt = Math.max(-1, Math.min(1, x * .74 + y * .38))
      activate()
      if (e.pointerType !== 'mouse') timer = window.setTimeout(release, 1650)
    }
    function activate() {
      if (reduced.matches) return
      clearTimeout(timer)
      target = 1
      queue()
    }
    function leave(e: PointerEvent) {
      if (e.pointerType === 'mouse') release()
    }
    function tap() {
      activate()
      timer = window.setTimeout(release, 1650)
    }
    function size() {
      const pixels = Math.min(1380, Math.ceil(canvas.clientWidth * devicePixelRatio))
      canvas.width = canvas.height = pixels
      ctx!.setTransform(pixels/1000, 0, 0, pixels/1000, pixels/2, pixels/2)
      if (reduced.matches) {
        progress = target = 0
        hero.style.removeProperty('--bloom')
      } else if (progress) queue()
    }
    const resize = new ResizeObserver(size)
    resize.observe(canvas)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerdown', move)
    hero.addEventListener('pointerleave', leave)
    key.addEventListener('click', tap)
    reduced.addEventListener('change', size)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      resize.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerdown', move)
      hero.removeEventListener('pointerleave', leave)
      key.removeEventListener('click', tap)
      reduced.removeEventListener('change', size)
    }
  }, [])
  return <>
    <canvas className="vortex" ref={ref} aria-hidden="true" />
    <button className="trigger" aria-label="点亮 F 键" />
  </>
}
