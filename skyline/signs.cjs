// Enamel fascia, edge lights and destination signs for the night ride.
const { surface, mix, animate } = require('./pixel.cjs')
const type = require('./letters.cjs')
const art = require('./icons.cjs')
const { sin, PI, round, max, min, abs, floor } = Math
const TAU = 2 * PI
const ink = 0x060925,
  navy = 0x161e4a,
  steel = 0x566497,
  ice = 0xe6fcff
const colors = [0x57ddff, 0xffb555, 0xc398ff]
const out = __dirname + '/../assets/'
function trim(s, t, c) {
  const { w, h, box, dot } = s
  s.pixels.fill(ink)
  for (let y = 2; y < h - 3; y++) {
    const v = y / h
    box(2, y, w - 4, 1, mix(ink, mix(navy, c, 0.15), max(0, 1 - 1.42 * v)))
  }
  box(1, 1, w - 2, 1, mix(c, steel, 0.42))
  box(1, 2, w - 2, 1, steel)
  box(1, h - 3, w - 2, 1, navy)
  box(1, h - 2, w - 2, 1, mix(c, ink, 0.55))
  for (let x = 2; x < w - 2; x += 4) box(x, 3, 2, 1, navy)
  for (const x of [1, w - 2]) {
    box(x, 3, 1, h - 6, navy)
    for (const y of [5, h - 6]) {
      const u = x === 1 ? x + 4 : x - 4
      box(u - 1, y - 1, 3, 3, ink)
      dot(u, y, steel)
    }
  }
  // A single pulse moves down the overhead rail.
  const phase = floor((w + 70) * t) - 8
  for (let j = 0; j < 52; j++) {
    const x = phase - j
    if (x < 3 || x > w - 4) continue
    box(x, 1, 1, 2, mix(j < 6 ? ice : c, steel, (j / 52) ** 2))
    if (j < 11) dot(x, 3, c)
  }
}
function word(s, text, x, y, c, config) {
  const style = { center: true, slant: 4, size: 2, bold: 1, space: 2, ...config }
  type(s, text, x - 1, y + 3, ink, style)
  type(s, text, x, y + 2, mix(c, navy, 0.53), style)
  type(s, text, x, y, (k) => mix(0xfffef3, c, max(0, k * 1.52 - 0.46)), style)
}
function sprite(s, name, cx, cy, t) {
  const [x0, y0] = [cx - 10, cy - 10 + round(1.3 * sin(TAU * t))]
  for (const [x, y, tone] of art[name]) {
    const d = abs(x + y * 0.62 - (t * 76 - 14))
    const shine = tone !== 0x080c28 && d < 3 ? mix(tone, 0xffffff, 0.68 * (1 - d / 3)) : tone
    s.dot(x0 + x, y0 + y, shine)
  }
}
function launchArrow(s, x, y, t, c) {
  const step = round(2 * max(0, sin(TAU * t)) ** 4)
  x += step
  y -= step
  for (let i = 0; i < 8; i++) s.box(x + i, y - i, 2, 2, c)
  s.box(x + 1, y - 7, 8, 2, c)
  s.box(x + 7, y - 7, 2, 8, c)
  s.box(x + 7, y - 7, 2, 2, ice)
}
function destination(i, small) {
  const s = small ? surface(104, 52) : surface(192, 42)
  const cx = small ? 52 : 24,
    cy = small ? 16 : 21
  const c = colors[i],
    name = ['badge', 'code', 'disks'][i]
  const text = ['LINKEDIN', 'LEETCODE', 'REPOS'][i]
  const file = ['link-linkedin', 'link-leetcode', 'link-repos'][i] + (small ? '-small' : '')
  animate(s, out + file, 60, 80, small ? 3 : 2, (f) => {
    const t = (f / 60 + 1 - i * 0.25) % 1
    trim(s, t, c)
    s.glow(cx, cy, 30, 24, c, 0.32)
    if (!small) {
      s.box(42, 8, 1, 26, ink)
      s.box(43, 8, 1, 26, mix(ink, c, 0.35))
      for (let j = 0; j < 3; j++) s.box(36, 16 + j * 4, 2, 2, (floor(t * 6) + j) % 3 ? steel : c)
      word(s, text, 104, 13, c, { space: i === 2 ? 4 : 2 })
      launchArrow(s, 171, 24, t, c)
    } else {
      for (let j = 0; j < 3; j++) s.box(12 + j * 4, 15, 2, 2, (floor(t * 6) + j) % 3 ? steel : c)
      word(s, text, 52, 30, c, { space: i === 2 ? 3 : 1, bold: 0, slant: 2 })
      launchArrow(s, 83, 19, t, c)
    }
    sprite(s, name, cx, cy, t)
  })
}
function rails(s, t, c, span) {
  const { w, h, box } = s,
    mid = floor(h / 2)
  for (let k = 0; k < 2; k++) {
    const x = k === 0 ? 10 : w - 10 - span
    box(x, mid - 1, span, 1, steel)
    box(x, mid + 2, span, 1, mix(navy, c, 0.34))
    for (let j = 1; j < span; j += 7) box(x + j, mid, 2, 2, navy)
    const pos = floor(t * (span + 16)) - 2
    for (let j = 0; j < 15; j++) {
      const u = pos - j
      if (u < 0 || u >= span) continue
      box(x + (k ? span - 1 - u : u), mid - 1, 1, 1, mix(ice, c, min(1, j / 6)))
    }
  }
}
function notes(small) {
  const w = small ? 304 : 576,
    h = small ? 38 : 32
  const s = surface(w, h)
  animate(s, out + 'project-notes' + (small ? '-small' : ''), 60, 80, 2, (f) => {
    const t = f / 60,
      c = 0x86cfff,
      x = w / 2,
      y = floor(h / 2)
    trim(s, t, c)
    rails(s, (t + 0.35) % 1, c, small ? 17 : 128)
    word(s, 'PROJECT NOTES', x, y - 8, c, { space: 2 })
    const bounce = round(2 * sin(TAU * t * 2))
    for (const k of [-1, 1]) {
      const a = x + k * 109
      for (let j = 0; j < 7; j++) {
        s.box(a - 7 + j, y - 4 + j + bounce, 3, 2, c)
        s.box(a + 6 - j, y - 4 + j + bounce, 3, 2, c)
      }
    }
  })
}
function playSign(s, t) {
  const c = 0xffb86b,
    x = s.w / 2,
    y = floor(s.h / 2)
  trim(s, t, c)
  rails(s, (t + 0.35) % 1, c, 69)
  word(s, 'LAST TRAIN HOME', x + 20, y - 10, c, { size: 3, height: 3, space: 3, slant: 5 })
  const off = round(max(0, sin(TAU * t * 2)) * 2)
  const px = x - 155 + off
  s.poly(ink, px - 2, y - 13, px + 19, y, px - 2, y + 13)
  s.poly(0xffdc8e, px, y - 11, px + 17, y, px, y + 11)
  s.box(px, y - 10, 2, 20, ice)
  s.glow(px + 4, y, 18, 14, c, 0.27 + 0.16 * sin(TAU * t * 2))
}
function projectIcon(name, index) {
  const s = surface(24, 24)
  animate(
    s,
    out + 'mini-' + name,
    48,
    90,
    3,
    (f) => {
      const t = (f / 48 + index / 4) % 1
      s.pixels.fill(0)
      sprite(s, name, 12, 12, t)
      const y = 2 + round(1.3 * sin(TAU * t))
      if (name === 'bot' && f >= 32 && f < 34) {
        for (const x of [9, 14]) {
          s.box(x, y + 7, 2, 1, 0x242952)
          s.box(x, y + 9, 2, 1, 0x242952)
        }
      }
      if (name === 'arcade' && f % 24 < 5) s.dot(18, y + 7, 0xfff3c9)
      if (name === 'contest' && f % 12 < 6) s.box(15, y + 11, 1, 1, 0x7affcc)
    },
    true,
  )
}
if (require.main === module) {
  const icons = ['bot', 'satchel', 'arcade', 'contest']
  icons.forEach(projectIcon)
  for (const small of [false, true]) {
    for (let i = 0; i < 3; i++) destination(i, small)
    notes(small)
  }
}
module.exports = { playSign }
