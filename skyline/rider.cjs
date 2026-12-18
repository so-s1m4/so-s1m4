const { mix } = require('./pixel.cjs')
const { cos, sin, PI, round } = Math
const black = 0x03051a,
  metal = 0x273c74,
  blue = 0x107ad8,
  cyan = 0x29eeff,
  white = 0xe0ffff,
  red = 0xff4c57

// 106 x 62 side-on cafe racer. The wheels turn independently of the suspension.
module.exports = function rider(s, x, y, t) {
  const px = (a, b, c) => s.dot(x + a, y + b, c)
  const box = (a, b, w, h, c) => s.box(x + a, y + b, w, h, c)
  const ln = (a, b, u, v, c) => s.line(x + a, y + b, x + u, y + v, c)
  const circ = (a, b, r, c) => s.disk(x + a, y + b, r, c)
  const p = (c, ...xy) => s.poly(c, ...xy.map((a, i) => a + (i % 2 ? y : x)))
  const glow = (a, b, u, v, c, k) => s.glow(x + a, y + b, u, v, c, k)
  // Narrow headlight beam just above the road, rear light trails.
  glow(100, 45, 38, 10, 0x27a1fc, 0.54)
  glow(92, 36, 28, 5, 0x3dafff, 0.52)
  for (let i = 0; i < 78; i++) {
    const f = i / 78
    const a = round(37 + f * 10)
    const col = s.pixels[(y + a) * s.w + x + 89 + i]
    const c = mix(col, 0x85eaff, (1 - f) ** 2 * 0.79)
    px(89 + i, a, c)
    if (i < 43) px(89 + i, a + 1, c)
  }
  for (let i = 0; i < 4; i++) {
    const l = round(32 + 18 * cos(t * PI * 10 + i) + 11 * cos(t * PI * 18 + i * 5))
    box(-l + 2, 29 + i * 2, l, 1, [0x91274b, red, 0x9e335c, 0x50295f][i])
  }
  for (let j = 0; j < 100; j++) {
    const k = round(57 + 2 * sin((PI * j) / 100))
    box(j, k, 1, 2, black)
  }
  glow(55, 58, 43, 4, 0x0080d1, 0.66)
  for (const a of [20, 85]) {
    circ(a, 47, 13, black)
    circ(a, 47, 11, 0x182755)
    circ(a, 47, 10, cyan)
    circ(a, 47, 9, blue)
    circ(a, 47, 8, black)
    for (let i = 0; i < 6; i++) {
      const angle = 2 * PI * (i / 6 + 18 * t)
      const u = round(cos(angle) * 8),
        v = round(sin(angle) * 8)
      ln(a, 47, a + u, 47 + v, metal)
      ln(a, 47, a - u, 47 - v, 0x132b59)
    }
    circ(a, 47, 4, blue)
    circ(a, 47, 3, metal)
    circ(a, 47, 2, black)
    px(a - 1, 46, cyan)
    px(a - 4, 38, white)
    px(a + 4, 56, white)
    glow(a, 57, 14, 2, cyan, 0.41)
  }
  // Bodywork, swingarm, raised tail, fork, fairings.
  p(
    black,
    1,
    28,
    27,
    30,
    40,
    33,
    49,
    25,
    61,
    23,
    71,
    26,
    81,
    24,
    90,
    35,
    78,
    38,
    63,
    54,
    36,
    54,
    30,
    40,
    2,
    32,
  )
  p(metal, 18, 47, 39, 39, 49, 43, 36, 48, 18, 49)
  ln(19, 47, 39, 43, 0x42a0d4)
  ln(24, 46, 39, 46, black)
  p(0x15244a, 4, 28, 33, 31, 34, 37, 8, 32)
  ln(4, 28, 28, 30, 0x7d91e5)
  ln(8, 31, 31, 35, blue)
  p(red, 1, 29, 15, 30, 11, 33, 1, 32)
  ln(2, 30, 12, 31, 0xffdb9c)
  glow(4, 31, 26, 6, 0xff293a, 0.38)
  p(0x263e71, 69, 32, 76, 33, 86, 47, 83, 48)
  ln(74, 34, 84, 47, 0x5790bc)
  ln(78, 36, 85, 46, black)
  p(0x111939, 50, 27, 62, 24, 74, 29, 80, 31, 61, 52, 44, 52)
  p(0x244782, 57, 29, 80, 31, 68, 34, 58, 47, 50, 40)
  p(0x091733, 60, 35, 73, 33, 64, 43, 58, 44)
  p(black, 66, 33, 76, 23, 82, 24, 89, 35, 72, 37)
  ln(78, 23, 82, 25, 0xff976c)
  ln(76, 25, 83, 29, metal)
  p(blue, 80, 32, 89, 31, 90, 34, 83, 37, 79, 36)
  ln(81, 35, 88, 32, cyan)
  ln(84, 35, 89, 33, white)
  glow(88, 34, 20, 7, cyan, 0.5)
  ln(79, 35, 69, 34, cyan)
  ln(69, 34, 61, 45, cyan)
  ln(61, 45, 47, 47, blue)
  ln(53, 50, 62, 49, cyan)
  ln(57, 30, 66, 30, 0x58abdb)
  for (let i = 0; i < 4; i++) ln(48 + i * 3, 40, 50 + i * 3, 36, black)
  // Boots, thigh, bent knee and the edge of the jacket.
  p(black, 22, 28, 32, 22, 54, 28, 57, 35, 46, 44, 49, 47, 44, 49, 32, 46, 43, 36, 26, 35)
  p(0x162754, 25, 28, 33, 24, 50, 30, 52, 33, 45, 36, 31, 33)
  ln(31, 27, 50, 32, 0x4460a1)
  ln(42, 36, 53, 34, blue)
  ln(53, 35, 39, 45, metal)
  ln(36, 46, 46, 48, 0x2579bc)
  ln(36, 42, 45, 36, 0x344c80)
  const bob = round(0.67 * sin(PI * 12 * t))
  y += bob
  p(black, 19, 29, 26, 21, 34, 12, 51, 6, 58, 9, 63, 17, 60, 20, 49, 22, 41, 31, 26, 32)
  p(0x152552, 25, 24, 34, 14, 50, 9, 53, 14, 39, 18, 36, 23, 26, 29)
  ln(22, 25, 35, 12, 0xff6a69)
  ln(35, 12, 49, 7, 0xf56885)
  ln(27, 24, 37, 15, 0x565590)
  ln(37, 15, 49, 11, 0x334586)
  ln(29, 29, 38, 27, blue)
  ln(33, 24, 40, 21, metal)
  p(black, 43, 12, 52, 13, 58, 22, 70, 25, 73, 29, 52, 28, 40, 20)
  p(metal, 45, 13, 53, 16, 56, 24, 50, 21, 43, 19)
  ln(44, 14, 50, 14, 0x6885ba)
  ln(51, 15, 55, 22, 0x188eda)
  ln(49, 20, 54, 25, blue)
  ln(54, 25, 68, 27, cyan)
  ln(66, 24, 72, 26, 0x5076cb)
  // Visor matches the bent stripe on the profile avatar.
  circ(60, 10, 10, black)
  p(black, 57, 11, 69, 10, 69, 19, 61, 21, 55, 17)
  p(0x1e3167, 51, 9, 53, 4, 58, 1, 64, 2, 69, 7, 65, 8, 56, 6)
  ln(51, 7, 55, 2, 0xff6683)
  ln(55, 2, 62, 0, 0xff9879)
  ln(64, 2, 69, 7, 0x72d9f9)
  ln(57, 4, 63, 4, 0x607cb6)
  circ(55, 12, 3, metal)
  circ(55, 12, 2, black)
  px(55, 12, 0x328fd9)
  ln(59, 10, 64, 12, cyan)
  ln(64, 12, 65, 15, cyan)
  ln(65, 15, 68, 16, white)
  ln(68, 16, 70, 10, cyan)
  ln(61, 19, 68, 18, blue)
  glow(66, 13, 10, 6, 0x16f7ff, 0.27)
  for (let i = 0; i < 11; i++) {
    const a = (i * 0.618 + t * 3) % 1
    px(-round(65 * a), 32 + round(a * 13 * sin(i * 7)), i % 2 ? 0xffae79 : red)
  }
}
