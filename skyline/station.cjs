// The concourse at midnight and the view from the last train.
const { surface, random, mix, animate } = require('./pixel.cjs')
const { playSign } = require('./signs.cjs')
const { floor, round, sin, cos, PI, abs } = Math
const TAU = 2 * PI,
  W = 510,
  H = 162
const s = surface(W, H),
  { box, line, poly, dot, disk, glow, pixels } = s
const ink = 0x060925,
  shadow = 0x101437,
  navy = 0x182251,
  blue = 0x35467c,
  steel = 0x7183b9
const aqua = 0x51ecff,
  coral = 0xff7765,
  orange = 0xffaf55,
  cream = 0xffeeaf,
  white = 0xe6fcff,
  mint = 0x59efcb
const colors = [aqua, orange, 0xd689ff]
const out = __dirname + '/../assets/'
function plate(x, y, w, h, c) {
  box(x + 1, y, w - 2, h, c)
  box(x, y + 1, w, h - 2, c)
}
const digits = [
  ['01110', '11011', '11011', '11011', '11011', '11011', '01110'],
  ['00110', '01110', '00110', '00110', '00110', '00110', '01111'],
  ['11110', '00011', '00011', '01110', '11000', '11000', '11111'],
  ['11110', '00011', '00011', '01110', '00011', '00011', '11110'],
]
function digit(n, x, y, c, scale) {
  digits[n].forEach((row, j) =>
    [...row].forEach((b, i) => {
      if (b === '1') box(x + scale * i, y + scale * j, scale, scale, c)
    }),
  )
}
function crescent(cx, cy, r, c) {
  const offset = round(0.45 * r)
  for (let y = -r; y <= r; y++)
    for (let x = -r; x <= r; x++) {
      if (x * x + y * y <= r * r && (x - offset) ** 2 + (y + offset) ** 2 > 0.9 * r * r)
        dot(cx + x, cy + y, c)
    }
}
function evening() {
  const pick = random(9823),
    int = (n) => floor(pick() * n)
  for (let y = 0; y < 106; y++) {
    const c = y < 63 ? mix(0x0c1349, 0x423da3, y / 63) : mix(0x423da3, 0xfe82a1, (y - 63) / 38)
    box(0, y, W, 1, c)
  }
  glow(281, 82, 190, 67, 0xd860b5, 0.5)
  for (let i = 0; i < 137; i++) dot(int(W), int(69) + 8, int(3) ? 0x927cdb : 0xfee8ef)
  glow(210, 45, 38, 38, 0xc0adff, 0.68)
  crescent(210, 45, 11, white)
  for (let i = 0; i < 31; i++) {
    const x = int(W),
      y = 51 + int(31)
    for (let n = 0; n < 6; n++)
      box(x + int(23), y + int(4), 4 + int(26), 1, mix(0x57449b, 0xf788b2, (y - 51) / 39))
  }
  for (let layer = 0; layer < 3; layer++) {
    for (let x = -3; x < W;) {
      const w = 4 + int(9),
        h = 10 + int(14) + round(9 * cos(x / 33)) + int(9) - 4 * layer
      const y = 108 - h
      const c = [0x554597, 0x342f79, 0x21205b][layer]
      box(x, y, w, h, c)
      box(x + w - 1, y, 1, h, mix(c, 0xf879bc, 0.34))
      if (!int(4)) {
        box(x + 1, y - 2, w - 3, 3, c)
        line(x + 2, y - 2, x + 2, y - 7, c)
        dot(x + 2, y - 8, coral)
      }
      for (let j = y + 2; j < 103; j += 3)
        for (let k = x + 1; k < x + w - 1; k += 2)
          if (!int(4)) dot(k, j, [0xbd7ded, 0x4788dd, 0xffac98, 0xffce97][int(4)])
      x += w + int(2)
    }
  }
  // The observation tower has two slowly pulsing aircraft lights.
  for (const x of [126, 379]) {
    poly(0x312c69, x - 8, 100, x, 46, x + 1, 46, x + 8, 100)
    line(x - 4, 83, x, 55, 0xd575df)
    box(x - 1, 39, 2, 22, navy)
    box(x - 5, 58, 11, 5, navy)
    box(x - 5, 59, 11, 1, coral)
    box(x - 3, 63, 7, 1, aqua)
  }
  for (let i = 0; i < 2; i++)
    for (let x = 0; x < W; x++) {
      let k = ((x + 37) % 174) / 174
      dot(x, 47 + 6 * i + round(10 * sin(k * PI)), 0x25235f)
    }
  for (let x = 137; x < W; x += 174) {
    box(x - 1, 44, 2, 53, 0x181847)
    for (let j = 46; j < 56; j += 6) box(x - 6, j, 14, 2, 0x181847)
  }
  // Railings at the far end of the platform.
  box(0, 98, W, 9, ink)
  box(0, 98, W, 1, 0x5f5e9f)
  box(0, 88, W, 2, 0x101038)
  box(0, 88, W, 1, 0x8074c2)
  box(0, 94, W, 1, 0x1b245b)
  for (let x = 0; x < W; x += 14) box(x, 90, 1, 12, ink)
  for (let x = 0; x < W; x += 31) {
    box(x, 98, 5, 1, 0xff977c)
    box(x + 7, 98, 17, 1, 0x333976)
  }
}
function floorTiles() {
  const g = random(127),
    int = (n) => floor(g() * n)
  for (let y = 102; y < H; y++) box(0, y, W, 1, mix(0x474382, 0x111233, (y - 102) / 52))
  for (let i = 0; i < 3; i++) {
    let u = 85 + 170 * i
    glow(u, 122, 98, 50, colors[i], 0.41)
    for (let j = 0; j < 175; j++) {
      const x = u + int(40) - int(40),
        y = 103 + int(56)
      const c = mix(pixels[y * W + x], colors[i], g() * 0.4)
      box(x, y, int(17) + 1, 1, c)
    }
  }
  for (const x of [14, 157, 182, 327, 353, 495]) glow(x, 107, 56, 40, 0x3780ed, 0.57)
  for (let j = 0; j < 550; j++) {
    const x = int(W),
      y = 104 + int(58)
    box(x, y, int(16) + 1, 1, mix(pixels[y * W + x], int(5) ? 0x0b1236 : 0xaaacf3, g() * 0.39))
  }
  for (let x = -25; x < 545; x += 32) {
    let u = x + round((x - 255) * 0.45)
    line(x, 102, u, H, 0x151840)
  }
  for (let y of [106, 113, 123, 136, 153]) {
    box(0, y, W, 1, 0x121434)
    for (let x = 0; x < W; x += 25) box(x + int(6), y + 1, int(15) + 1, 1, 0x434a8b)
  }
  box(0, 103, W, 1, orange)
  box(0, 104, W, 1, 0x865076)
  for (let x = 0; x < W; x += 5) box(x, 104, 2, 1, 0xc28b6a)
}
function structure() {
  box(0, 0, W, 13, ink)
  for (let x = 0; x < W; x += 14) box(x, 0, 9, 8, shadow)
  box(0, 5, W, 2, 0x262351)
  box(0, 8, W, 1, 0x573568)
  box(0, 13, W, 7, navy)
  box(0, 16, W, 1, 0x3e417f)
  box(0, 18, W, 4, ink)
  for (let i = 0; i < 4; i++) {
    const x = i * 170
    for (const k of [-1, 1]) {
      poly(ink, x, 16, x + k * 43, 16, x, 59)
      poly(0x2a316a, x + k * 7, 23, x + k * 31, 23, x + k * 7, 47)
      poly(ink, x + k * 10, 25, x + k * 25, 25, x + k * 10, 40)
      line(x + k * 10, 48, x + k * 35, 23, 0x56559a)
      for (let j = 0; j < 3; j++) dot(x + k * (13 + 5 * j), 40 - j * 5, steel)
    }
    box(x - 8, 0, 17, 121, ink)
    box(x - 6, 5, 13, 110, navy)
    box(x - 6, 8, 2, 101, 0x393d7b)
    box(x + 4, 0, 2, 110, 0x263874)
    box(x - 4, 23, 7, 86, 0x0e1233)
    box(x - 5, 78, 11, 3, 0xfe8d6a)
    box(x - 5, 83, 11, 2, 0xd44764)
    box(x - 10, 109, 21, 13, ink)
    box(x - 9, 110, 19, 3, blue)
    box(x - 11, 120, 23, 3, 0x060822)
    if (i === 1 || i === 2) {
      plate(x - 11, 47, 23, 28, ink)
      box(x - 9, 49, 19, 24, 0x40518d)
      box(x - 8, 50, 17, 22, 0x1f335f)
      box(x - 7, 51, 15, 2, aqua)
      for (let a = 0; a < 3; a++) {
        const y = 56 + a * 5
        box(x - 6, y, 3, 2, colors[a])
        box(x - 1, y, 5 + (a % 2), 1, 0xafb6d2)
        box(x + 5, y, 2, 1, 0xb285bc)
      }
    }
  }
  for (let x = 8; x < W; x += 17) dot(x, 15, steel)
  for (let i = 0; i < 3; i++) {
    const x = 85 + 170 * i
    for (let k of [-1, 1]) {
      let u = x + k * 46
      box(u - 15, 21, 31, 5, ink)
      box(u - 14, 24, 29, 2, 0x67a2e8)
      box(u - 12, 25, 25, 1, white)
      glow(u, 25, 28, 16, 0x71d2ff, 0.48)
    }
    // The number boards are also readable when the scene scales down to phone width.
    for (let j of [-15, 15]) box(x + j - 1, 16, 3, 16, ink)
    plate(x - 27, 28, 55, 37, ink)
    plate(x - 25, 30, 51, 33, 0x353975)
    plate(x - 24, 31, 49, 31, 0x090c26)
    box(x - 22, 60, 45, 2, colors[i])
    digit(0, x - 16, 35, cream, 3)
    digit(i + 1, x + 2, 35, cream, 3)
    glow(x, 55, 43, 32, colors[i], 0.12)
    box(x - 24, 31, 49, 1, steel)
    for (let k of [-22, 22]) dot(x + k, 34, steel)
  }
}
function gate(x, c) {
  for (let side of [-1, 1]) {
    const u = x + side * 25
    box(u - 9, 120, 19, 3, 0x0b0c2b)
    plate(u - 8, 88, 17, 33, ink)
    box(u - 7, 90, 15, 26, navy)
    box(u - 6, 92, 12, 22, 0x252f6a)
    box(u - 7, 90, 2, 26, 0x6566a0)
    box(u + 5, 91, 2, 24, 0x0a1234)
    box(u - 7, 89, 14, 1, 0x9b9fce)
    box(u - 6, 90, 12, 3, 0x232653)
    box(u - 5, 91, 9, 1, c)
    box(u - 4, 95, 9, 10, ink)
    for (let k = -2; k <= 2; k++) box(u + k, 98 + abs(k), 1, 2, mint)
    box(u, 101, 1, 3, mint)
    const start = side === 1 ? x + 1 : x - 17
    box(start, 102, 17, 6, 0x0d1136)
    box(start + 1, 103, 15, 3, 0x5b5998)
    box(start + 2, 103, 13, 1, c)
  }
}
function drinks() {
  const x = 456,
    y = 70
  plate(x, y, 45, 63, ink)
  plate(x + 1, y + 1, 41, 59, 0x90386b)
  box(x + 2, y + 2, 38, 57, 0xdc4564)
  box(x + 3, y + 3, 36, 3, 0xffbd9c)
  box(x + 4, y + 8, 33, 26, 0x541e56)
  for (let j = 0; j < 3; j++) {
    const a = y + 9 + 8 * j
    box(x + 5, a, 31, 7, 0xaadafe)
    box(x + 5, a, 31, 1, white)
    for (let i = 0; i < 6; i++) {
      const u = x + 6 + 5 * i
      box(u, a + 3, 4, 4, [0xff586c, 0x237fbf, 0x52366a, 0xff9947][(i + j) % 4])
      box(u + 1, a + 2, 2, 2, navy)
      box(u, a + 4, 2, 1, cream)
      dot(u + 1, a + 8, aqua)
    }
  }
  box(x + 5, y + 37, 12, 2, cream)
  box(x + 5, y + 40, 8, 1, orange)
  box(x + 26, y + 36, 10, 10, navy)
  box(x + 27, y + 37, 8, 3, 0x5eddb1)
  box(x + 28, y + 43, 6, 1, ink)
  box(x + 5, y + 48, 25, 8, 0x962550)
  box(x + 6, y + 49, 23, 5, ink)
  box(x + 7, y + 49, 21, 1, blue)
  box(x + 41, y + 3, 2, 50, 0x411a54)
  glow(x + 21, y + 19, 40, 29, 0x8cf5ff, 0.27)
  glow(x + 20, y + 65, 43, 29, 0xff4056, 0.44)
}
function bench() {
  for (let x of [16, 74]) {
    box(x, 113, 4, 28, ink)
    box(x + 1, 117, 1, 22, steel)
    box(x - 2, 141, 8, 1, ink)
  }
  for (let i = 0; i < 3; i++) {
    const y = 112 + i * 5
    box(11, y, 71, 5, ink)
    box(12, y, 69, 4, 0x84334e)
    box(14, y, 65, 2, 0xe26649)
    box(15, y, 64, 1, 0xffaa62)
  }
  poly(ink, 12, 126, 81, 126, 86, 135, 6, 135)
  for (let i = 0; i < 2; i++) box(12 - i * 2, 127 + i * 3, 70 + 4 * i, 2, 0xe1734e)
  for (let x of [9, 80]) {
    box(x, 120, 3, 13, ink)
    box(x, 120, 4, 1, steel)
  }
}
function cat(x, y, t, k = 1) {
  const b = (a, v, w, h, c) => box(x + a * k, y + v * k, w * k, h * k, c)
  // A tuxedo cat with a red scarf.
  const wag = round(2 * sin(t * TAU * 2))
  for (let j = 0; j <= 10; j++) b(3 + j, 5 + round(2 * sin(j / 3)) + round((wag * j) / 10), 2, 2, ink)
  b(-5, -1, 11, 9, ink)
  b(-7, 1, 4, 7, ink)
  b(-6, -9, 12, 10, ink)
  b(-7, -7, 14, 6, ink)
  b(-6, -12, 2, 4, ink)
  b(-4, -10, 2, 2, ink)
  b(5, -12, 2, 5, ink)
  b(3, -10, 2, 2, ink)
  b(-6, -11, 1, 3, 0x808bb7)
  b(-6, -7, 1, 4, blue)
  b(-4, -8, 5, 1, navy)
  b(6, -7, 1, 5, 0x545486)
  if (t < 0.68 || t > 0.735) {
    b(-4, -5, 2, 2, cream)
    b(3, -5, 2, 2, cream)
  }
  b(-1, -3, 2, 1, coral)
  b(-2, -2, 4, 2, white)
  b(-5, 0, 11, 2, 0xe54c52)
  b(4, 2, 2, 3, coral)
  b(-2, 2, 4, 2, white)
  b(-1, 4, 2, 1, white)
  b(-5, 7, 3, 1, cream)
  b(1, 7, 3, 1, cream)
}
function station() {
  evening()
  floorTiles()
  structure()
  colors.forEach((c, i) => gate(85 + i * 170, c))
  drinks()
  bench()
  const base = pixels.slice(),
    r = random(913)
  const drops = Array.from({ length: 138 }, () => [floor(r() * W), r(), 1 + floor(3 * r())])
  function frame(f) {
    const t = f / 72
    pixels.set(base)
    for (let [x, y, v] of drops) {
      const u = (y + v * t) % 1
      const xi = x - round(10 * u),
        yi = round(25 + u * 77)
      if (
        xi < 11 ||
        xi > 454 ||
        abs(((xi + 85) % 170) - 85) < 12 ||
        (abs((xi % 170) - 85) < 27 && yi < 67) ||
        (abs((xi % 170) - 85) > 16 && abs((xi % 170) - 85) < 34 && yi >= 88)
      )
        continue
      box(xi, yi, 1, 1 + v, mix(pixels[yi * W + xi], 0x77cfff, 0.37))
    }
    for (let [x, phase] of [
      [126, 0],
      [379, 0.2],
    ]) {
      const a = (1 + sin(TAU * (3 * t + phase))) / 2
      dot(x, 39, mix(coral, white, a))
      glow(x, 39, 9, 8, coral, a)
    }
    for (let i = 0; i < 3; i++) {
      let x = 85 + 170 * i
      const a = sin(TAU * (2 * t - i / 3))
      glow(x, 62, 47, 18, colors[i], 0.19 + 0.13 * a)
      for (let j = 0; j < 5; j++) {
        const progress = (j * 0.618 + t * 3) % 1
        box(
          x - 32 + 17 * j,
          134 + ((j * 13) % 26),
          round(10 * progress),
          1,
          mix(0x252450, colors[i], 0.64 * (1 - progress)),
        )
      }
    }
    cat(41, 121, t)
    // Light from the drink machine falls onto the wet tiles.
    if (f % 36 < 18) box(483, 107, 8, 2, cream)
  }
  animate(s, out + 'platforms', 72, 80, 2, frame)
  // One hit area covers the complete platform and its illuminated play sign.
  const sign = surface(W, 40),
    entrance = surface(W, H + sign.h)
  animate(entrance, out + 'play-train', 72, 80, 2, (f) => {
    frame(f)
    playSign(sign, f / 72)
    entrance.pixels.set(pixels)
    entrance.pixels.set(sign.pixels, W * H)
  })
}
station()

function helmet(x, y) {
  const p = (c, ...a) => poly(c, ...a.map((v, i) => v + (i % 2 ? y : x)))
  const l = (a, b, u, v, c) => line(x + a, y + b, x + u, y + v, c)
  disk(x, y, 21, ink)
  disk(x, y, 19, navy)
  p(ink, -20, -7, 15, -9, 21, 0, 20, 20, 13, 24, -15, 21, -21, 5)
  p(0x293d76, -19, -7, -13, -15, -6, -18, 6, -18, 15, -10, 5, -11, -6, -12)
  l(-16, -11, -10, -17, coral)
  l(-10, -17, 0, -20, orange)
  l(6, -18, 14, -13, 0x6979ae)
  l(14, -13, 19, -7, aqua)
  p(0x13285d, -6, -9, 19, -4, 19, 8, 11, 15, -6, 9)
  p(ink, -4, -7, 19, -3, 17, 5, 12, 11, -4, 7)
  l(-4, -2, 7, 3, aqua)
  l(7, 3, 9, 8, aqua)
  l(9, 8, 15, 11, white)
  l(15, 11, 18, 4, aqua)
  l(15, 13, 19, 20, aqua)
  l(11, 21, 18, 20, blue)
  l(-12, 10, 7, 19, blue)
  l(-12, 11, 4, 19, 0x173b79)
  disk(x - 11, y + 3, 6, blue)
  disk(x - 11, y + 3, 5, ink)
  disk(x - 11, y + 3, 2, navy)
  glow(x + 9, y + 7, 16, 16, aqua, 0.23)
}
function carriage() {
  const ran = random(180)
  const width = 576
  const buildings = surface(width, 42)
  for (let row = 0; row < 2; row++) {
    for (let x = 0; x < width;) {
      const w = 4 + floor(13 * ran()),
        h = 5 + floor(ran() * (35 - row * 16))
      buildings.box(x, 42 - h, w, h, row ? 0x101438 : 0x242466)
      buildings.box(x, 42 - h, 1, h, row ? 0x263068 : 0x384496)
      if (ran() < 0.2) buildings.box(x + 3, 40 - h, 3, 3, 0x242466)
      for (let i = 2; i < w - 1; i += 3)
        for (let y = 44 - h; y < 41; y += 4)
          if (ran() < 0.43)
            buildings.box(
              x + i,
              y,
              1 + floor(2 * ran()),
              1,
              [0xffb078, 0x6ab6f5, 0xa883f1][floor(3 * ran())],
            )
      x += w + floor(ran() * 2)
    }
  }
  pixels.fill(0x71304b)
  // Warm pool of light on enamel wall panels, behind the seats.
  for (let y = 0; y < 106; y++) box(0, y, W, 1, mix(0xe98e59, 0x8a3651, y / 104))
  for (let x of [18, 232, 278, 492]) {
    box(x, 0, 3, 116, 0x7f3b4e)
    box(x, 0, 1, 112, 0xffbb75)
  }
  for (let x of [27, 285]) {
    plate(x - 4, 9, 206, 93, 0x612652)
    plate(x - 4, 11, 206, 91, orange)
    plate(x - 3, 10, 204, 89, ink)
    for (let j = 0; j < 81; j++) box(x, j + 14, 198, 1, mix(0x0b1241, 0x5452a8, (j / 81) ** 2))
    for (let j = 0; j < 62; j++) dot(x + floor(195 * ran()), 17 + floor(48 * ran()), 0x8e81b2)
    box(x, 93, 198, 1, 0x5461a3)
  }
  glow(373, 46, 52, 47, 0xff8888, 0.42)
  crescent(373, 46, 16, 0xfcdbbe)
  plate(240, 27, 30, 36, ink)
  plate(241, 28, 28, 34, navy)
  digit(0, 244, 37, cream, 2)
  digit(2, 256, 37, cream, 2)
  box(243, 55, 24, 2, colors[1])
  // Seat cushions.
  box(0, 97, W, 67, ink)
  for (let x = 0; x < W; x += 51) {
    plate(x, 99, 50, 31, 0x7f2b48)
    plate(x + 2, 100, 47, 28, 0xca4741)
    box(x + 4, 100, 42, 2, 0xff9254)
    for (let j = 0; j < 5; j++) box(x + 5 + j * 9, 104, 2, 20, 0xa3334e)
    box(x + 3, 124, 44, 5, 0x99314c)
    plate(x, 130, 50, 13, 0xfe7550)
    box(x + 2, 131, 46, 2, 0xffad5c)
    plate(x, 137, 50, 9, 0x862845)
  }
  box(0, 147, W, 6, 0x632341)
  box(0, 150, W, 1, 0xcd5246)
  box(0, 157, W, 3, 0x3e2450)
  for (let x of [8, 500]) {
    box(x, 0, 5, 153, ink)
    box(x + 1, 0, 3, 149, 0xcc6c54)
    box(x + 2, 0, 1, 146, cream)
  }
  box(0, 0, W, 7, ink)
  box(0, 6, W, 2, 0xc97950)
  box(0, 8, W, 2, 0x622845)
  for (let x of [119, 391]) {
    box(x - 51, 3, 102, 4, 0xffbb67)
    box(x - 48, 5, 96, 2, cream)
    glow(x, 5, 92, 19, orange, 0.49)
  }
  const base = pixels.slice()
  animate(
    s,
    out + 'last-train',
    96,
    70,
    2,
    (f) => {
      const t = f / 96
      pixels.set(base)
      for (let x of [27, 285]) {
        for (let j = 0; j < 42; j++)
          for (let i = 0; i < 198; i++) {
            const col = buildings.pixels[j * width + ((x + i + 6 * f) % width)]
            if (col) dot(x + i, j + 51, col)
          }
        box(x, 85, 198, 1, 0x845789)
        for (let i = 0; i < 198; i++) if ((i + x + 12 * f) % 144 < 4) box(x + i, 14, 1, 79, 0x0b1033)
        for (let j = 0; j < 76; j++) {
          const u = x + 76 - j
          for (let i of [0, 1, 2, 3, 4, 10, 11, 113, 114, 115]) {
            const k = (15 + j) * W + u + i
            pixels[k] = mix(pixels[k], 0x72a0f9, 0.19)
          }
        }
      }
      for (let x of [59, 93, 192, 318, 417, 451]) {
        const d = round(4 * sin(TAU * t * 2 + x / 210))
        line(x, 10, x + d, 28, 0xa86559)
        line(x + 1, 10, x + d + 1, 28, 0xf3b371)
        for (let k = 0; k < 2; k++) {
          line(x + d, 28 + k, x + 2 * d - 6, 37 + k, cream)
          line(x + d, 28 + k, x + 2 * d + 6, 37 + k, cream)
          box(x + 2 * d - 6, 37 + k, 13, 1, cream)
        }
      }
      for (let x of [202, 303]) box(x - 24, 135, 48, 3, 0x6d2544)
      cat(203, 112, t, 3)
      helmet(305, 112)
    },
    false,
  )
}
carriage()
