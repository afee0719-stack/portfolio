type Brush = CanvasRenderingContext2D
const tau = Math.PI * 2

function light(c: Brush, radius: number, strength: number) {
  const glow = c.createRadialGradient(0, 0, 0, 0, 0, radius)
  glow.addColorStop(0, '#aeefff')
  glow.addColorStop(.15, '#267affba')
  glow.addColorStop(.5, '#0356ff46')
  glow.addColorStop(1, '#102aff00')
  c.globalAlpha = strength
  c.fillStyle = glow
  c.fillRect(-radius, -radius, radius * 2, radius * 2)
}

function glint(c: Brush, x: number, y: number, r: number) {
  c.fillStyle = '#dcfaff'
  c.beginPath()
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8, d = i % 2 ? .09 : 1
    c.lineTo(x + Math.cos(a) * r * d, y + Math.sin(a) * r * d * .65)
  }
  c.fill()
}

// Each fan curls from the same optical centre. The pointer changes its opening.
export function bloom(c: Brush, r: number, open: number, angle: number, left: number) {
  c.save()
  c.rotate(-.06 + .075 * angle)
  c.scale(1, .75)
  light(c, r * .73, open * .35)
  for (const side of [-1, 1]) {
    c.save()
    c.scale(side < 0 ? -Math.min(1, (left - 4) / r) : 1, 1)
    for (let blade = 0; blade < 4; blade++) {
      c.save()
      const growth = Math.pow(open, 1 + blade * .38)
      const lift = (1 - growth) * .93 + side * angle * .14
      c.rotate(.14 - blade * .38 - lift)
      const len = r * (.54 + .46 * growth) * (.96 - blade * .067 + .032 * Math.sin(2 * blade + side * angle))
      const ink = c.createLinearGradient(0, 0, len, 0)
      ink.addColorStop(0, '#004dff08')
      ink.addColorStop(.26, '#277aff65')
      ink.addColorStop(.58, blade % 2 ? '#3584ff' : '#82baff')
      ink.addColorStop(.78, '#bbfcff')
      ink.addColorStop(1, blade % 2 ? '#9e82ff77' : '#4293ff88')
      c.strokeStyle = ink
      for (let j = 0; j <= 38; j++) {
        const f = j / 38
        const d = len * (1 - .45 * f * f)
        const sweep = (.48 + .12 * Math.sin(blade + angle)) * (1 - f * 1.32)
        const rise = (.13 + .28 * Math.sin(f * 2.9 + lift)) * d
        c.beginPath()
        c.moveTo(0, 0)
        c.bezierCurveTo(d * .39, d * .12, d * .55, -d * sweep, d, -rise)
        c.bezierCurveTo(d * .76, .07 * d, d * .38, d * (.17 - f * .42), 0, 0)
        c.globalAlpha = growth * (j === 0 ? .98 : .066 + .31 * Math.pow(1-f, 8))
        c.lineWidth = j === 0 ? 1.4 : .78
        c.stroke()
        if (!j) {
          c.globalAlpha = growth * .18
          c.fillStyle = ink
          c.fill()
          // A glint runs along the outer cubic as each blade opens.
          const t = growth, u = 1 - t
          const x = d * (3*u*u*t*.39 + 3*u*t*t*.55 + t*t*t)
          const y = d * (3*u*u*t*.12 - 3*u*t*t*sweep) - rise*t*t*t
          c.save()
          c.translate(x,y)
          light(c, d * .15, growth * .64)
          c.globalAlpha = growth
          glint(c, 0, 0, (blade % 2 ? 8 : 5) + 10 * Math.sin(Math.PI*t))
          c.restore()
        }
      }
      c.restore()
    }
    c.restore()
  }
  c.strokeStyle = '#84d8ff'
  c.globalAlpha = .64 * Math.sin(Math.PI * open)
  c.lineWidth = .85
  c.beginPath()
  c.ellipse(0, 0, r * 1.04, r * .68, 0, -Math.PI, 0)
  c.stroke()
  for (let i = 0; i < 172; i++) {
    const d = r * (.26 + .78 * ((i * .618) % 1))
    const a = ((i * .4281) % 1) * 3.52 - .16 + (1-open) * .51
    c.globalAlpha = open * (.51 + .45 * Math.sin(i * 12 + angle * 2))
    glint(c, Math.cos(a) * d, -Math.sin(a) * d, i % 11 ? 2.1 : 5.4)
  }
  c.restore()
}
