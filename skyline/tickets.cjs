const { surface, random, mix, animate } = require('./pixel.cjs')
const type = require('./letters.cjs')
const { round, cos, sin, PI, floor, abs, max, min, sqrt } = Math
const W = 244,
  H = 68
const s = surface(W, H),
  { box, poly, dot, disk, line, pixels, glow } = s
const ink = 0x080d2c,
  navy = 0x1d2852,
  paper = 0xfff0ce,
  ice = 0xe6fcff
const themes = [
  [0xffaf6a, 0xffdb9c, 0x793939, 0x401e35, 0xc96b44],
  [0x69e1de, 0xb7fcf2, 0x2466a1, 0x0d3556, 0x459ebb],
]
function glint(x, y, c) {
  box(x, y - 2, 1, 5, c)
  box(x - 2, y, 5, 1, c)
  dot(x, y, ice)
}
function rosette(i) {
  const [accent, pale, deep, dark, mid] = themes[i]
  glow(31, 35, 31, 34, mid, 0.39)
  if (!i) {
    // Folded ribbon and bronze medallion
    for (const sign of [-1, 1]) {
      const p = (c, ...a) => poly(c, ...a.map((v, k) => (k % 2 ? v : 32 + sign * v)))
      p(ink, 0, 9, 20, 9, 10, 30, -5, 30)
      p(sign === 1 ? 0xbf3e5a : 0x394897, 2, 10, 18, 10, 9, 28, -4, 28)
      p(0xffedc2, 8, 10, 11, 10, 4, 26, 1, 26)
      p(sign === 1 ? 0xff7850 : 0x6994cc, 16, 10, 18, 10, 10, 26, 8, 26)
    }
    for (const [r, c] of [
      [17, ink],
      [16, deep],
      [15, accent],
      [13, paper],
      [12, deep],
      [11, mid],
    ])
      disk(32, 40, r, c)
    for (let j = 0; j < 21; j++)
      dot(32 + round(14 * cos(j * 0.3)), 40 + round(14 * sin(j * 0.3)), j % 3 ? paper : deep)
    type(s, '3', 27, 34, dark, { size: 2, bold: 1 })
    type(s, '3', 26, 33, paper, { size: 2, bold: 1 })
    glint(21, 29, ice)
    glint(46, 45, ice)
  } else {
    for (let sign of [1, -1]) {
      const p = (c, ...a) => poly(c, ...a.map((v, k) => (k % 2 ? v : 32 + sign * v)))
      p(ink, 1, 37, 12, 35, 20, 59, 11, 56, 6, 62)
      p(0x5676d6, 2, 38, 10, 36, 17, 56, 11, 54, 7, 59)
      p(accent, 8, 39, 10, 38, 16, 56, 14, 55)
    }
    const star = (r, c) => {
      const pts = []
      for (let n = 0; n < 32; n++) {
        const radius = r - (n % 2) * 3
        pts.push(32 + round(cos((PI * n) / 16) * radius), 29 + round(sin((PI * n) / 16) * radius))
      }
      poly(c, ...pts)
    }
    star(23, ink)
    star(21, accent)
    star(18, mid)
    disk(32, 29, 14, pale)
    disk(32, 29, 13, deep)
    disk(32, 29, 11, dark)
    for (let j = 0; j < 4; j++) {
      line(24, 28 + j, 29, 33 + j, ice)
      line(30, 33 + j, 40, 22 + j, ice)
    }
    glint(21, 17, ice)
    glint(45, 39, ice)
  }
  for (let sign of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      let x = 32 + sign * (25 - round((j - 1) ** 2 * 0.67)),
        y = 28 + j * 6
      line(x, y, x - sign * (j - 1), y + 5, mid)
      line(x, y + 3, x - sign * 3, y, pale)
      line(x, y + 4, x + sign * 3, y + 1, accent)
    }
  }
}
function ticket(i) {
  const [accent, pale, deep, dark, mid] = themes[i]
  const r = random(8178 + i),
    int = (n) => floor(r() * n)
  for (let y = 0; y < H; y++) {
    box(0, y, W, 1, mix(i ? ice : paper, pale, y / H))
    box(0, y, 63, 1, mix(navy, ink, y / H))
    box(215, y, 29, 1, mix(pale, accent, 0.37))
  }
  for (let a = 0; a < 15; a++)
    for (let y = 1; y < H - 1; y++) {
      const x = round(172 + a * 5 + 17 * sin(0.07 * y + 0.13 * a))
      if (x < 214) dot(x, y, mix(pixels[y * W + x], mid, 0.26))
    }
  for (let a = 0; a < 790; a++) {
    const x = 63 + int(151),
      y = int(H)
    dot(x, y, mix(pixels[y * W + x], mid, r() * 0.23))
  }
  box(63, 0, 2, H, mid)
  box(70, 26, 137, 1, mid)
  box(70, 48, 137, 1, mid)
  type(s, i ? 'CERTIFIED TESTER' : 'ACSC JUNIOR', 71, 10, dark, {
    size: 1,
    bold: 1,
    space: 2,
    height: 1,
  })
  type(s, i ? 'ISTQB' : '3RD PLACE', 70, 30, ink, { size: 2, bold: 1, space: 2 })
  type(s, i ? 'FOUNDATION LEVEL 4.0' : 'LINZ / AUSTRIA / 2026', 71, 53, dark, { space: 1 })
  if (i)
    for (let x = 149; x < 204; x += 10) {
      poly(deep, x, 43, x + 6, 30, x + 12, 30, x + 6, 43)
    }
  for (let y = 1; y < H; y += 5) box(214, y, 1, 3, dark)
  for (let y = 8; y < 59;) {
    const h = 1 + int(3)
    box(221, y, 16, h, ink)
    y += h + 1 + int(2)
  }
  for (let x = 0; x < W; x++) {
    let edge = x < 63 ? accent : mid
    box(x, 0, 1, 2, edge)
    box(x, H - 2, 1, 2, edge)
  }
  box(0, 0, 2, H, accent)
  box(W - 2, 0, 2, H, mid)
  rosette(i)
  for (const x of [214, 0, W - 1]) {
    for (const y of x === 214 ? [0, H - 1] : [34]) {
      disk(x, y, 6, x === 0 ? accent : mid)
      disk(x, y, 5, 0)
    }
  }
  for (const x of [0, W - 1]) for (const y of [0, H - 1]) disk(x, y, 3, 0)
  const still = pixels.slice()
  const end = i ? 'istqb' : 'acsc'
  // Light catches the raised metal, then the scanner reads the perforated stub.
  animate(
    s,
    __dirname + '/../assets/' + end,
    72,
    80,
    3,
    (f) => {
      pixels.set(still)
      const t = (f / 72 + (i ? 0.41 : 0)) % 1
      if (t < 0.34) {
        const x0 = -3 + t * 220
        for (let y = 8; y < 60; y++)
          for (let x = 8; x < 57; x++) {
            const d = abs(x + y * 0.39 - x0 - 10)
            const r = sqrt((x - 32) ** 2 + (y - (i ? 29 : 40)) ** 2)
            if (r > (i ? 20 : 16) || d > 7) continue
            const base = still[y * W + x]
            dot(x, y, mix(base, ice, (1 - d / 7) ** 2 * 0.67))
          }
      }
      const a = sin(PI * min(1, max(0, (t - 0.2) / 0.21))) ** 2
      if (a > 0.01) {
        const x = i ? 46 : 44,
          y = i ? 18 : 32
        glow(x, y, 11, 11, paper, 0.78 * a)
        const reach = round(a * 5)
        for (let d = -reach; d <= reach; d++) {
          dot(x + d, y, ice)
          dot(x, y + d, ice)
        }
      }
      if (t > 0.42 && t < 0.82) {
        const u = (t - 0.42) / 0.4
        const y = round(7 + 52 * u)
        const c = i ? 0x38ffdf : 0xff7846
        glow(229, y, 12, 7, c, 0.72)
        for (let x = 219; x <= 238; x++) {
          dot(x, y, mix(still[y * W + x], c, min(1, 6 * sin(PI * u))))
        }
        box(219, y, 2, 1, ice)
        box(237, y, 2, 1, ice)
      }
    },
    'fixed',
  )
}
ticket(0)
ticket(1)
