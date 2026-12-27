import { useEffect, useRef } from 'react'
import painting from './assets/vortex.webp'

export default function Vortex() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const context = canvas.getContext('2d')
    if (!context) return
    const ctx = context
    const image = canvas.parentElement!.querySelector('img')!

    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const colors = ['#ff8f4e', '#ffdab0', '#738fff', '#4286ff', '#70f4ff', '#c2faff']
    const strands = Array.from({ length: 560 }, (_, i) => ({
      angle: i % 6 * Math.PI / 3 + (Math.random() - .5) * .75,
      distance: Math.random() * 8,
      light: Math.random(),
      color: colors[i % 6],
    }))
    let width = 0, height = 0, top = 0, frame = 0, last = 0
    let hover = 0, bloom = 0, travel = 0

    function draw(now: number) {
      frame = 0
      const elapsed = Math.min(48, now - last)
      last = now
      const target = Math.min(1, Math.max(0, (scrollY - top) / height))
      const ease = 1 - Math.exp(-elapsed / 90)
      travel += (target - travel) * ease
      bloom += (hover - bloom) * ease
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'
      if (reduce.matches || target === 1 || (!hover && bloom < .001 && target === 0 && travel < .001)) {
        image.style.opacity = ''
        travel = target
        return
      }
      const pulse = Math.sin(Math.PI * travel)
      const flight = Math.sin(Math.PI * Math.min(1, travel * 1.45))
      const x = width * (.735 - .15 * travel)
      const y = height * (.47 + .44 * travel)
      const glow = pulse + bloom * .68
      const radius = height * (.85 + bloom * .25)
      image.style.opacity = String(1 - flight * .75)
      const halo = ctx.createRadialGradient(x, y, 0, x, y, height * .47)
      halo.addColorStop(0, 'rgba(255,198,135,0)')
      halo.addColorStop(.24, 'rgba(255,162,79,.28)')
      halo.addColorStop(.56, 'rgba(41,151,255,.16)')
      halo.addColorStop(1, 'rgba(21,74,237,0)')
      ctx.globalAlpha = Math.min(1, glow)
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, width, height)

      // Trace the bright edges of six ribbons down the tunnel.
      const strength = flight + .34 * bloom
      if (strength > .001) {
        for (let arm = 0; arm < 6; arm++) {
          ctx.strokeStyle = colors[arm]
          for (let i = 0; i < 18; i++) {
            ctx.beginPath()
            for (let j = 0; j <= 88; j++) {
              const z = 10 * Math.exp(-j * .045)
              const theta = arm * Math.PI / 3 + 1.38 * Math.log(z) + travel * 2.4 + bloom * .25
                + .27 * Math.sin(z * .72 + i * .07 + arm + travel * 4)
                + .08 * Math.sin(i * .4 + z * .4 - travel * 3) + i * .015
              const r = radius / z
              ctx.lineTo(x + Math.cos(theta) * r, y + Math.sin(theta) * r * .84)
            }
            ctx.lineWidth = i < 4 ? 17 * (5 - i) : (i % 3 === 0 ? 2.4 : .75)
            ctx.globalAlpha = strength * (i < 4 ? .052 : .32 + .22 * Math.cos(i))
            ctx.stroke()
          }
        }
      }

      // The camera advances down a helical tube. Near filaments sweep past faster.
      for (const s of strands) {
        const depth = (s.distance + 8 - travel * 7 - bloom * .7) % 8 + .18
        const a = s.angle + travel * 2.4 + bloom * .25
        const tail = .006 + pulse * (.08 + s.light * .33)
        ctx.beginPath()
        for (let i = 0; i <= 5; i++) {
          const z = depth + i / 5 * tail
          const theta = a + 1.38 * Math.log(z)
          const r = radius / z
          ctx.lineTo(x + Math.cos(theta) * r, y + Math.sin(theta) * r * .84)
        }
        ctx.strokeStyle = s.color
        ctx.globalAlpha = Math.min(1, (.12 + glow * 1.2) * s.light * (1 - depth / 8.18))
        ctx.lineWidth = .52 + Math.min(3, 2.5 / depth) * s.light
        ctx.stroke()
      }
      if (Math.abs(hover - bloom) + Math.abs(target - travel) > .001) queue()
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function resize() {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      top = rect.top + scrollY
      const scale = Math.min(devicePixelRatio, 1.6)
      canvas.width = width * scale
      canvas.height = height * scale
      ctx.scale(scale, scale)
      queue()
    }
    function scroll() {
      if (!reduce.matches && (scrollY - top < height || travel < 1)) queue()
    }
    function enter(event: PointerEvent) {
      if (event.pointerType === 'mouse') { hover = 1; queue() }
    }
    function leave() { hover = 0; queue() }
    resize()
    canvas.addEventListener('pointerenter', enter)
    canvas.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', resize)
    reduce.addEventListener('change', queue)
    return () => {
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointerenter', enter)
      canvas.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', resize)
      reduce.removeEventListener('change', queue)
    }
  }, [])

  return (
    <div className="vortex" aria-hidden="true">
      <img src={painting} alt="" fetchPriority="high" />
      <canvas ref={ref} />
    </div>
  )
}
