type Brush = CanvasRenderingContext2D
type Point = { x: number; y: number }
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

// Sweep a bundle of filaments along the local normal of the measured route.
export function ribbon(c: Brush, tail: Point[], power: number, phase: number, width: number) {
  const end = tail.length - 1
  const normals = tail.slice(1).map((point, i) => {
    const dx = point.x - tail[i].x, dy = point.y - tail[i].y
    const length = Math.hypot(dx, dy) || 1
    return { x: -dy / length, y: dx / length }
  })
  const fade = c.createLinearGradient(0, 0, tail[end].x, tail[end].y)
  fade.addColorStop(0, '#d9f8ff')
  fade.addColorStop(.3, '#67cbff')
  fade.addColorStop(.66, '#2868ffb0')
  fade.addColorStop(1, '#825aff00')
  c.strokeStyle = fade
  c.lineCap = 'round'
  for (let j = -3; j < 18; j++) {
    c.beginPath()
    for (let i = 0; i < end; i++) {
      const { x, y } = tail[i]
      const f = i / end
      const a = f * 7 + phase + (j % 2) * Math.PI + j * .062
      const offset = j < 0 ? 0 : Math.sin(a) * Math.sin(f * Math.PI) * width * (.46 + j / 31)
      c.lineTo(x + normals[i].x * offset, y + normals[i].y * offset)
    }
    c.lineWidth = j < 0 ? [24, 8, 1.3][j + 3] : j % 6 ? .8 : 1.65
    c.globalAlpha = power * (j < 0 ? [.045, .13, .96][j+3] : j % 6 ? .28 : .76)
    c.stroke()
  }
  for (let i = 1; i < end; i += 2) {
    const p = tail[i]
    c.globalAlpha = power * (1 - i / end) * .78
    glint(c, p.x + width * Math.sin(17 * i), p.y + width * Math.cos(8 * i + phase), i % 9 ? 1.65 : 5)
  }
}

// Rotate the eight vertices in depth. Paint the back edges through the sapphire.
export function prism(c: Brush, size: number, turn: number, twist: number, open: number) {
  light(c, size * (1.95 + open), .47 + open * .18)
  const yaw = .07 + turn * 1.17
  const tilt = .11 + turn * .63
  const vertices = Array.from({length: 8}, (_, i) => {
    const x = (i & 1) - .5, y = ((i >> 1) & 1) - .5, z = (i >> 2) - .5
    const u = x * Math.cos(yaw) - z * Math.sin(yaw)
    const v = z * Math.cos(yaw) + x * Math.sin(yaw)
    const depth = v * Math.cos(tilt) + y * Math.sin(tilt)
    const scale = size * .9 / (1 - depth * .14)
    return { x: u * scale, y: (y * Math.cos(tilt) - v * Math.sin(tilt)) * scale, depth }
  })
  c.rotate(twist)
  c.lineJoin = 'round'
  const faces = [[0,1,3,2],[4,6,7,5],[1,5,7,3],[0,2,6,4],[2,3,7,6],[0,4,5,1]]
  const depth = (face: number[]) => face.reduce((sum, i) => sum + vertices[i].depth, 0)
  faces.sort((a, b) => depth(a) - depth(b))
  for (const face of faces) {
    const [a,,b] = face.map(i => vertices[i])
    const glass = c.createLinearGradient(a.x, a.y, b.x, b.y)
    glass.addColorStop(0, '#c5f7ff')
    glass.addColorStop(.18, '#277dff')
    glass.addColorStop(.32, '#062b98')
    glass.addColorStop(.55, '#060e4c')
    glass.addColorStop(.59, '#123d9c')
    glass.addColorStop(.82, '#1364ff')
    glass.addColorStop(1, '#76e3ff')
    const plane = new Path2D()
    for (const i of face) plane.lineTo(vertices[i].x, vertices[i].y)
    plane.closePath()
    c.globalCompositeOperation = 'source-over'
    c.fillStyle = glass
    c.globalAlpha = depth(face) > 0 ? .62 : .88
    c.fill(plane)
    c.strokeStyle = '#a8e8ff'
    c.lineWidth = Math.max(.65, size * .023)
    c.stroke(plane)
    c.save()
    c.scale(.68, .68)
    c.strokeStyle = '#8cd1ff'
    c.globalAlpha = .68
    c.stroke(plane)
    c.restore()
  }
  c.globalCompositeOperation = 'lighter'
  c.globalAlpha = .94
  glint(c, vertices[4].x, vertices[4].y, size * (.2 + open * .2))
  light(c, size * .46, .93)
  c.rotate(-twist)
  c.scale(1, .11)
  light(c, size * (1.45 + open * 1.4), .51 + open * .34)
}

// The same fibres run through the pen stroke, the exploded component and the iris.
// Coordinates match the SVG so the two layers stay registered through resizing.
export function weave(c: Brush, time: number) {
  const stack = Math.min(time, 1)
  const iris = time - stack
  const twist = Math.sin(time * Math.PI)
  c.save()
  c.clearRect(0, 0, 600, 460)
  c.translate(300, 230)
  c.globalCompositeOperation = 'lighter'
  light(c, 224, .18 + .65 * Math.abs(twist))
  c.scale(1 - .14 * twist ** 2, 1 - .14 * twist ** 2)
  c.rotate(twist * .94)
  const ink = c.createLinearGradient(-245, -160, 245, 178)
  ink.addColorStop(0, '#07278b')
  ink.addColorStop(.23, '#375bff')
  ink.addColorStop(.42, '#7fcfff')
  ink.addColorStop(.55, '#4582ff')
  ink.addColorStop(.78, '#8aeaff')
  ink.addColorStop(1, '#1937aa')
  c.strokeStyle = ink
  const count = 288
  for (let i = 0; i < count; i++) {
    const f = i / count, phase = f * tau, seed = i * 13.53
    const angle = phase + time * 2.1
    const roll = Math.sin(angle * 4 + iris * 2.7)
    const focus = .5 + .5 * Math.cos(phase * 7 + time * 3)
    const inner = 125 + roll * 6
    const outer = 197 + 11 * Math.cos(angle * 9) + 11 * Math.sin(seed)
    const stem = 1 - iris
    const turn = angle + .68 + .21 * focus
    const left = (f - .5) * (133 + 130 * stack)
    const wave = 84 * Math.sin(phase * .6 + time * 3.4) + 102 * twist
    const x = -stem * (254 + 21 * Math.sin(seed)) + iris * inner * Math.cos(angle)
    const y = stem * (left + wave) + iris * inner * Math.sin(angle)
    const endX = stem * (251 + 23 * Math.cos(seed)) + iris * outer * Math.cos(turn)
    const endY = stem * (left - wave) + iris * outer * Math.sin(turn)
    c.beginPath()
    c.moveTo(x, y)
    c.bezierCurveTo(
      -stem * 114 + iris * 113 * Math.cos(turn), stem * (176 * Math.cos(phase + time) - wave) + iris * 113 * Math.sin(turn),
      stem * 117 + iris * 186 * Math.cos(angle), stem * (wave - 180 * Math.sin(phase + time)) + iris * 186 * Math.sin(angle),
      endX, endY)
    c.lineWidth = i % 14 ? .62 + (1 - focus) * 1.6 : 6
    c.globalAlpha = (i % 14 ? .045 + .33 * focus ** 4 : .048) * (.7 + 1.45 * iris + .6 * Math.abs(twist))
    c.stroke()
    if (i % 3 === 0) {
      c.globalAlpha = .32 + .54 * focus
      glint(c, endX, endY, i % 21 ? 1.6 : 5.5)
      glint(c, x, y, i % 12 ? 1.8 : 4)
    }
  }
  c.restore()
}
