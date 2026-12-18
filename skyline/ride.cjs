const { surface, animate, random, mix } = require('./pixel.cjs')
const data = require('./days.json')
const { sin, cos, PI, round, floor, max, min, sqrt, log2 } = Math
const TAU = 2 * PI,
  W = 600,
  H = 210,
  frames = 144
const s = surface(W, H),
  { box, line, dot, pixels, glow } = s
const rng = random(9141)
const int = (n) => floor(rng() * n)
const ink = 0x060926,
  aqua = 0x5df4ff,
  ice = 0xe6fcff,
  salmon = 0xff7862
const horizon = 129,
  stars = [],
  beacons = [],
  ripples = []
if (data.counts.length !== 120) throw Error('Expecting 120 days')

function sky() {
  const stops = [
    [0, 0x050b2d],
    [28, 0x101f68],
    [55, 0x283789],
    [78, 0x9256a5],
    [93, 0xe47592],
    [112, 0xffbc8d],
    [130, 0xff996f],
  ]
  for (let y = 0; y <= horizon; y++) {
    const i = stops.findIndex(([a]) => a > y)
    const [l, c] = stops[i - 1],
      [r, d] = stops[i]
    for (let x = 0; x < W; x++) {
      const glowHere = max(0, 1 - Math.abs(x - 451) / 370)
      const col = mix(c, d, (y - l) / (r - l))
      dot(x, y, mix(0x091343, col, 0.2 + 0.8 * glowHere))
    }
  }
  for (let i = 0; i < 196; i++) {
    const x = int(W),
      y = int(81)
    dot(x, y, mix(pixels[y * W + x], 0x87ceff, 0.39 + rng() * 0.58))
    if (i % 11 === 0 && x > 211) stars.push([x, y, int(144)])
  }
  // The setting sun sits behind the streaks of cloud.
  glow(454, 61, 147, 105, 0xff6e79, 0.54)
  glow(454, 61, 62, 62, 0xff947f, 0.7)
  const r = 31
  for (let j = -r; j <= r; j++) {
    const a = round(sqrt(r * r - j * j))
    let color = mix(0xfffcdc, 0xff9674, ((j + r) / (2 * r)) ** 1.25)
    box(454 - a, j + 61, a * 2 + 1, 1, color)
  }
  function cloud(x, y, w, b, up, edge) {
    for (let j = 0; j < w; j++) {
      const depth = floor(
        (0.56 + 0.16 * sin(0.26 * j) + 0.17 * cos(0.059 * j) + 0.06 * sin(0.84 * j)) *
          b *
          sin((PI * j) / w),
      )
      if (depth < 1) continue
      const k = x + j,
        a = y + round(1.7 * sin(j * 0.073))
      box(k, a - depth, 1, depth, up)
      if (int(4) !== 0) dot(k, a, edge)
      if (depth > 4 && int(4)) dot(k, a - 1, mix(edge, up, 0.5))
    }
    for (let j = 0; j < 20; j++) box(x + int(w), y + int(4) + 1, int(18) + 1, 1, int(3) ? up : edge)
  }
  cloud(-15, 63, 183, 16, 0x151b52, 0x343571)
  cloud(80, 78, 180, 13, 0x28225c, 0x64477f)
  cloud(145, 66, 100, 6, 0x312665, 0x644681)
  cloud(268, 47, 114, 10, 0x2d2864, 0x6a4987)
  cloud(324, 70, 100, 10, 0x843d79, 0xd66a8a)
  cloud(482, 52, 136, 18, 0x3e2865, 0xa05083)
  cloud(530, 39, 106, 11, 0x26245c, 0x563779)
  cloud(462, 83, 164, 18, 0xa44371, 0xff877b)
  for (const [x, y, w, c] of [
    [387, 59, 48, 0xfc938b],
    [392, 60, 55, 0xffbaa1],
    [418, 66, 22, 0xff8e80],
    [446, 71, 56, 0xfb7673],
    [469, 69, 68, 0xff9a7d],
    [397, 82, 63, 0xee7777],
    [395, 83, 40, 0xff8b72],
    [461, 87, 74, 0xff9d79],
    [296, 73, 71, 0xbd608a],
  ])
    box(x, y, w, 1, c)
  // Receding mountain ridges.
  for (let row = 0; row < 3; row++) {
    let j = 0
    for (let x = 0; x < W; x++) {
      j = 0.86 * j + 2 * rng() - 1
      const y = round(
        89 + row * 11 + 6 * sin(x / 25 + row) + 8 * sin(x / 56 + 0.5 * row) + j + 10 * cos(x / 110 + 2),
      )
      const c = mix(
        [0x543573, 0x3e3373, 0x223176][row],
        [0xea767f, 0xb35e8b, 0x795795][row],
        max(0, 1 - Math.abs(x - 454) / 152),
      )
      box(x, y, 1, 130 - y, c)
    }
  }
}
function city() {
  // Atmospheric background silhouettes are distinct from the lit daily towers.
  for (let layer = 0; layer < 3; layer++) {
    for (let x = 0; x < W;) {
      const w = 2 + int(8),
        a = 2 + int(17) + floor(4 * (2 - layer)) + floor(7 * (1 + sin(x * 0.037 + layer)))
      const y = horizon - a
      const light = max(0, 1 - Math.abs(x - 456) / 95)
      const color = mix(
        [0x334491, 0x222975, 0x101959][layer],
        [0xd57688, 0x955279, 0x453566][layer],
        light,
      )
      box(x, y, w, a, color)
      box(x, y, 1, a, mix(color, 0xff8882, 0.18))
      if (int(3) === 0) box(x + 1, y - 2, w - 2, 2, color)
      if (int(5) === 0) box(x + 1, y - int(6), 1, 7, color)
      for (let j = 1; j < w - 1; j += 2)
        for (let k = 2; k < a; k += 3)
          if (!int(4)) dot(x + j, y + k, mix(color, int(3) ? 0x72a1f7 : 0xff9a81, 0.48))
      x += w + int(2)
    }
  }
  const neon = [0x52eeff, 0xff8367, 0xa391ff, 0xff96c2, 0x4ab3ff]
  data.counts.forEach((v, i) => {
    const x = i * 5
    if (!v) {
      box(x, horizon - 4, 5, 4, 0x0c113c)
      return
    }
    const height = 21 + round(10.3 * log2(1 + v)),
      y = horizon - height
    const light = neon[i % 5],
      face = mix(0x071038, light, 0.17)
    box(x, y, 5, height, 0x040829)
    box(x + 1, y + 1, 3, height - 1, face)
    box(x + 1, y + 1, 1, height - 1, mix(face, light, 0.23))
    if (i % 4 === 0) box(x + 3, y + 1, 1, height - 1, mix(light, face, 0.4))
    for (let j = y + 2; j < horizon - 1; j += 3) {
      const lit = int(3) !== 0
      if (lit) box(x + 1 + int(2), j, 1 + int(2), 1, mix(face, light, 0.4 + rng() * 0.6))
      if (!int(3)) dot(x + 3, j, 0xffd294)
    }
    box(x, y, 4, 1, mix(light, ice, 0.18))
    if (v >= 8) {
      box(x + 1, y - 3, 3, 3, ink)
      box(x + 2, y - 8, 1, 7, 0x191948)
      box(x + 1, y - 3, 1, 3, light)
      dot(x + 2, y - 8, salmon)
      beacons.push([x + 2, y - 8, int(100)])
    }
    if (v > 35) {
      box(x + 2, y - 15, 1, 16, 0x0c1640)
      box(x + 3, y - 9, 1, 16, aqua)
      box(x + 1, y - 8, 2, 1, aqua)
      beacons.push([x + 2, y - 15, 0])
    }
  })
  for (let x = 0; x < W; x++) {
    let height = 3 + int(6)
    box(x, horizon - height, 1, height, 0x10143d)
    if (int(3)) dot(x, horizon - 2 - int(4), int(2) ? 0x41b5fe : 0xf68682)
    if (!int(7)) box(x, horizon - 1, 3, 1, int(2) ? 0xffc28a : 0x61cbfa)
  }
  // Water and broken reflected bands of windows.
  for (let y = horizon; y <= 164; y++) {
    const depth = y - horizon
    for (let x = 0; x < W; x++) {
      const a = pixels[(horizon - 1 - depth) * W + max(0, min(W - 1, x + int(5) - 2))]
      const v = max(0, 1 - Math.abs(x - 453) / 110)
      dot(x, y, mix(mix(0x12348c, 0xe06988, v), a, 0.36 + rng() * 0.46))
    }
    for (let j = 0; j < 70; j++) {
      const x = int(W),
        col = pixels[y * W + x]
      box(x, y, 1 + int(10), 1, mix(col, 0x0b1546, 0.25 + rng() * 0.5))
    }
  }
  for (let j = 0; j < 150; j++) {
    const x = int(W),
      y = 130 + int(27)
    ripples.push([x, y, 1 + int(7), int(144), x > 407 && x < 500 ? 0xffbe88 : 0x67e3ff])
  }
}
function highway(f) {
  // The railing is farther from the camera than the lane markings.
  for (let x = -32 + ((f * 4) % 32); x < 640; x += 32) {
    const u = W - x
    box(u, 151, 3, 17, ink)
    box(u, 151, 1, 16, 0x263571)
  }
  box(0, 149, W, 3, ink)
  box(0, 149, W, 1, 0x957fb3)
  box(0, 158, W, 1, ink)
  box(0, 163, W, 6, 0x070b28)
  box(0, 164, W, 1, 0x41498a)
  for (let x = 0; x <= W + 32; x += 32) {
    const u = x - ((f * 4) % 32)
    box(u, 150, 4, 1, 0xff9a62)
    box(u + 7, 150, 13, 1, 0x32306c)
  }
  for (let j = 169; j < H; j++) box(0, j, W, 1, mix(0x172756, 0x080a22, (j - 169) / 34))
  box(0, 171, W, 1, 0xb88998)
  box(0, 172, W, 1, 0x514771)
  for (let x = -10; x <= W + 108; x += 108) {
    const u = x - ((f * 9) % 108)
    box(u, 196, 57, 2, 0x686b95)
    box(u + 1, 196, 45, 1, 0x999abd)
    box(u + 9, 174, 11, 1, 0x7e4964)
  }
  const b = random(109)
  for (let i = 0; i < 94; i++) {
    const row = floor(b() * 38) + 172
    const u = (floor(b() * 576) + 576 * 4 - f * (row < 190 ? 8 : 12)) % 576
    const len = floor(2 + 21 * b())
    const c = row < 199 ? 0x283064 : 0x1d254e
    box(u, row, len, 1, c)
    if (u < 25) box(u + 576, row, len, 1, c)
  }
  box(0, 206, W, 4, 0x03051a)
}
function wordmark() {
  const shapes = {
    s: ['01111111', '11111111', '11000000', '11111110', '01111111', '00000011', '11111111', '11111110'],
    o: ['01111110', '11111111', '11000011', '11000011', '11000011', '11000011', '11111111', '01111110'],
    '-': ['00000', '00000', '00000', '11111', '11111', '00000', '00000', '00000'],
    1: ['00111', '01111', '11011', '00011', '00011', '00011', '00011', '00011'],
    m: [
      '110000011',
      '111000111',
      '111101111',
      '111111111',
      '110111011',
      '110010011',
      '110000011',
      '110000011',
    ],
    4: ['11000011', '11000011', '11000011', '11000011', '11111111', '11111111', '00000011', '00000011'],
  }
  for (const z of [4, 2, 0]) {
    let left = 17
    for (const letter of 'so-s1m4') {
      const rows = shapes[letter]
      rows.forEach((row, i) => {
        for (let j = 0; j < row.length; j++)
          if (row[j] === '1')
            for (let k = 0; k < 3; k++) {
              const y = i * 3 + k
              const color =
                z === 4 ? 0x060925 : z ? 0x1e6cab : mix(0xfffcf0, 0x91eaff, Math.max(0, (y - 8) / 17))
              box(left + j * 3 + floor((23 - y) / 3) - floor(z / 2), 17 + y + z, 3, 1, color)
            }
      })
      left += rows[0].length * 3 + 2
    }
  }
}

const drawBike = require('./rider.cjs')
sky()
city()
const clean = pixels.slice()
wordmark()
const still = pixels.slice()
function frame(f, backdrop = still, bikeX) {
  pixels.set(backdrop)
  const t = f / frames
  for (const [x, y, p] of stars) {
    const a = sin(TAU * (p / 144 + t * 2))
    if (a > 0.89) {
      box(x - 1, y, 3, 1, 0x7797d9)
      box(x, y - 1, 1, 3, 0x7797d9)
      dot(x, y, ice)
    }
  }
  for (const [x, y, p] of beacons) {
    const a = (1 + sin(TAU * (t * 3 + p / 100))) / 2
    dot(x, y, mix(0x77385a, 0xffaf8d, a))
    if (a > 0.76) glow(x, y, 5, 4, 0xff6447, (a - 0.76) * 2)
  }
  if (f > 26 && f < 54) {
    const x = 479 - 6 * (f - 26),
      y = 2 + 2 * (f - 26)
    for (let i = 0; i < 42; i++) {
      const k = x + i + (y - round(i / 3)) * W
      if (y - round(i / 3) > 0)
        pixels[k] = mix(pixels[k], ice, (1 - i / 42) * sin((PI * (f - 26)) / 28))
    }
  }
  for (const [x, y, n, p, c] of ripples) {
    const a = sin(TAU * (t * 4 + p / 144))
    if (a > 0) box(x + round(2 * a), y, n, 1, mix(still[y * W + x], c, a * 0.7))
  }
  // A local train runs along the far bank.
  const engine = round(-81 + 750 * t)
  if (engine < 610) {
    for (let i = 0; i < 5; i++) {
      const left = engine - 17 * i
      box(left, 123, 16, 5, 0x261947)
      box(left, 123, 16, 1, 0x9993eb)
      box(left, 127, 16, 1, 0xbb3973)
      for (let j = 1; j < 15; j += 3) box(left + j, 124, 2, 2, 0xffcf89)
    }
    box(engine + 15, 126, 2, 1, 0xfffbda)
    glow(engine + 17, 126, 12, 4, 0xffca63, 0.85)
  }
  highway(f)
  const x = round(265 + 72 * sin(TAU * t) + 21 * sin(TAU * t * 2 + 0.4))
  drawBike(s, bikeX ?? x, 127 + round(2 * sin(TAU * t * 2)), t)
}
if (require.main === module) animate(s, __dirname + '/../assets/night-ride', frames, 50, 2, frame)

// Unlettered scene for the two wallpaper compositions.
module.exports = (f, bikeX) => {
  frame(f, clean, bikeX)
  return s
}
