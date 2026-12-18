const { animate, surface } = require('./pixel.cjs')
const { round, cos, sin, PI } = Math
const black = 0x060b25,
  ice = 0xe0feff,
  blue = 0x5067ab,
  cyan = 0x36eff9,
  navy = 0x1e2954
const orange = 0xff7946,
  gold = 0xffcf6a,
  cream = 0xffefb5,
  red = 0xf45062
const s = surface(112, 86),
  { pixels, box, dot, line, disk, poly, glow } = s
function panel(x, y, w, h, tone, r = 2) {
  box(x + r, y, w - 2 * r, h, tone)
  box(x, y + r, w, h - 2 * r, tone)
  if (r >= 2) box(x + 1, y + 1, w - 2, h - 2, tone)
}
function note(x, y, k) {
  for (const [color, z] of [
    [black, 1],
    [k, 0],
  ]) {
    box(x + z, y + z, 2, 8, color)
    box(x + 2 + z, y + z, 3, 2, color)
    box(x - 3 + z, y + 7 + z, 5, 3, color)
    box(x + 4 + z, y + 2 + z, 2, 2, color)
  }
}
function radio(f) {
  const t = f / 48
  pixels.fill(0)
  // Bakelite case, aerial and handle.
  line(65, 32, 93, 4, black)
  line(66, 33, 94, 5, black)
  line(67, 34, 95, 6, black)
  line(66, 32, 94, 4, 0x699ec0)
  line(69, 32, 82, 19, 0xa3dafa)
  disk(94, 4, 2, black)
  disk(94, 4, 1, cyan)
  panel(11, 26, 88, 54, black, 4)
  box(18, 78, 13, 4, black)
  box(80, 78, 13, 4, black)
  panel(19, 15, 51, 13, black, 3)
  panel(24, 20, 41, 7, 0, 1)
  box(21, 16, 46, 2, 0x664169)
  box(19, 19, 2, 7, 0x91566d)
  box(23, 16, 25, 1, 0xe98951)
  for (let j = 0; j < 3; j++) {
    box(75 + j * 6, 22, 5, 5, black)
    box(76 + j * 6, 23, 3, 3, j === 2 ? orange : 0x6979ab)
  }
  panel(13, 28, 84, 49, 0x742f4b, 3)
  panel(13, 28, 78, 47, 0xd36540, 2)
  panel(14, 29, 76, 45, 0xf39951, 2)
  box(16, 28, 71, 1, gold)
  box(15, 30, 1, 40, gold)
  for (let i = 0; i < 13; i++) box(92, 34 + i * 3, 4, 2, black)
  panel(17, 32, 71, 39, black, 2)
  panel(18, 33, 69, 37, 0x452a48, 2)
  panel(19, 34, 67, 35, 0x1b1933, 2)
  // Perforated grille and vibrating cone.
  disk(37, 51, 17, black)
  disk(37, 51, 16, 0x69435a)
  disk(37, 51, 15, 0x292142)
  disk(37, 51, 12, black)
  disk(37, 51, 9 + round(1.3 * sin(t * PI * 10)), 0x4c3a57)
  disk(37, 51, 7, black)
  disk(37, 51, 5, 0xad594b)
  disk(37, 51, 4, 0xf38545)
  for (let i = -16; i <= 16; i += 2)
    for (let j = -15; j <= 15; j += 2) if (i * i + j * j < 225) box(37 + i, 51 + j, 1, 2, black)
  panel(55, 35, 29, 17, black, 1)
  box(56, 36, 27, 15, 0x9d462d)
  box(57, 37, 25, 13, 0x341e32)
  for (let i = 0; i < 11; i++) {
    const a = round(2 + 7 * (0.4 + 0.3 * sin(t * PI * 8 + i * 1.1) + 0.3 * cos(t * PI * 6 + i * 0.5)))
    box(59 + i * 2, 48 - a, 1, a, orange)
    dot(59 + i * 2, 47 - a, cream)
  }
  glow(69, 43, 14, 8, orange, 0.42)
  for (let n = 0; n < 2; n++) {
    const u = 62 + 15 * n
    disk(u, 60, 7, black)
    disk(u, 60, 6, 0x9b8691)
    disk(u, 60, 5, 0x303052)
    line(u - 2, 64, u + 2, 56, black)
    line(u - 1, 62, u + 2, 56, cream)
  }
  const blink = sin(t * PI * 6) > 0.1
  box(19, 72, 5, 1, blink ? cream : red)
  for (let i = 0; i < 2; i++) {
    const a = (t + i * 0.5) % 1
    if (a < 0.79) note(8 + round(15 * a) + i * 21, 18 - round(a * 22), i ? cyan : gold)
  }
  for (let i = 0; i < 3; i++) {
    if ((t * 3 + i / 4) % 1 > 0.68) continue
    for (let j = -3 - i * 2; j <= 3 + i * 2; j++)
      dot(102 + i * 4 - round(j * j * 0.045), 47 + j, i % 2 ? gold : orange)
  }
}
function terminal(f) {
  const t = f / 64
  pixels.fill(0)
  // CRT and a small network switch.
  panel(19, 5, 69, 55, black, 4)
  panel(21, 7, 65, 50, 0x38477b, 3)
  panel(21, 7, 55, 50, 0x829dd3, 3)
  panel(22, 8, 53, 47, 0xc0d7e4, 3)
  box(24, 7, 48, 1, ice)
  box(23, 9, 2, 39, 0xe3f6eb)
  for (let j = 0; j < 9; j++) box(78, 14 + 3 * j, 6, 2, navy)
  panel(25, 11, 46, 37, 0x6577a3, 3)
  panel(26, 12, 45, 36, black, 3)
  panel(28, 14, 41, 31, 0x0b2440, 3)
  for (let i = 0; i < 14; i++) box(30, 16 + 2 * i, 37, 1, 0x0b364d)
  box(31, 16, 27, 1, 0x12617b)
  box(30, 17, 1, 10, 0x124b61)
  // The prompt, the outgoing request and the returning answer.
  for (let i = 0; i < 3; i++) {
    dot(33 + i, 20 + i, cyan)
    dot(33 + i, 24 - i, cyan)
  }
  const len = 2 + Math.min(16, f)
  box(39, 22, len, 2, cyan)
  if (f % 14 < 9) box(40 + len, 21, 3, 4, ice)
  const reply = Math.min(1, Math.max(0, (f - 32) / 16))
  for (let i = 0; i < 3; i++) {
    const a = Math.max(0, Math.min(1, reply * 3 - i))
    box(33, 29 + i * 4, round([27, 19, 23][i] * a), 2, i === 0 ? 0x9dfff1 : 0x33b5c9)
  }
  glow(48, 29, 22, 17, cyan, 0.14)
  box(28, 51, 8, 2, navy)
  box(37, 51, 3, 2, red)
  box(63, 51, 4, 2, 0x2d9f9e)
  panel(14, 58, 77, 13, black)
  panel(16, 59, 73, 9, 0x536598)
  box(16, 59, 59, 8, 0x9fb7ce)
  box(17, 59, 54, 1, ice)
  box(33, 62, 24, 2, navy)
  box(60, 62, 4, 2, 0x4f7299)
  for (let j = 0; j < 3; j++) box(20 + j * 3, 62, 2, 2, (j + f) % 5 < 3 ? 0x23ffe8 : black)
  poly(black, 17, 70, 69, 70, 78, 79, 78, 82, 7, 82, 7, 79)
  poly(0xb8cfe3, 18, 71, 68, 71, 75, 79, 10, 79)
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 13; i++) box(18 + 4 * i - j * 2, 72 + j * 2, 3, 1, navy)
  box(28, 78, 21, 1, blue)
  box(11, 80, 62, 1, 0x4c5388)
  const y = 16 + round(sin(t * PI * 2) * 2)
  if (f > 8 && f < 60) {
    panel(63, y, 43, 24, black, 3)
    panel(65, y + 2, 39, 20, f >= 34 ? 0x5cf4de : 0x839dff, 2)
    poly(black, 70, y + 24, 69, y + 31, 79, y + 24)
    poly(f >= 34 ? 0x5cf4de : 0x839dff, 72, y + 21, 71, y + 27, 79, y + 21)
    if (f < 34) {
      for (let j = 0; j < 3; j++) disk(76 + j * 8, y + 12 - round(1.7 * sin(t * PI * 8 + j)), 2, navy)
    } else {
      line(77, y + 12, 82, y + 16, navy)
      line(82, y + 16, 92, y + 7, navy)
      line(77, y + 13, 82, y + 17, navy)
      line(82, y + 17, 92, y + 8, navy)
    }
  }
}
if (require.main === module) {
  animate(s, __dirname + '/../assets/radio', 48, 80, 2, radio, true)
  animate(s, __dirname + '/../assets/terminal', 64, 70, 2, (f) => terminal((f + 45) % 64), true)
}

// Both props live on the same small canvas. Composite each frame before drawing the next one.
module.exports = {
  radio(f) {
    radio(f)
    return s
  },
  terminal(f) {
    terminal((f + 45) % 64)
    return s
  },
}
