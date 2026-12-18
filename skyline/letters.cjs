// Seven-row lettering for the shop signs and the two ticket stubs.
const rows = {
  A: [14, 17, 17, 31, 17, 17, 17],
  B: [30, 17, 17, 30, 17, 17, 30],
  C: [15, 16, 16, 16, 16, 16, 15],
  D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  G: [15, 16, 16, 23, 17, 17, 15],
  H: [17, 17, 17, 31, 17, 17, 17],
  I: [7, 2, 2, 2, 2, 2, 7],
  J: [7, 1, 1, 1, 1, 17, 14],
  K: [17, 18, 20, 24, 20, 18, 17],
  L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17],
  N: [17, 25, 25, 21, 19, 19, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13],
  R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4],
  W: [17, 17, 17, 21, 21, 27, 17],
  X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4],
  Z: [31, 1, 2, 4, 8, 16, 31],
  0: [14, 17, 19, 21, 25, 17, 14],
  1: [2, 6, 2, 2, 2, 2, 7],
  2: [30, 1, 1, 14, 16, 16, 31],
  3: [30, 1, 1, 14, 1, 1, 30],
  4: [2, 6, 10, 18, 31, 2, 2],
  5: [31, 16, 16, 30, 1, 1, 30],
  6: [14, 16, 16, 30, 17, 17, 14],
  7: [31, 1, 2, 4, 8, 8, 8],
  8: [14, 17, 17, 14, 17, 17, 14],
  9: [14, 17, 17, 15, 1, 1, 14],
  '.': [0, 0, 0, 0, 0, 3, 3],
  ' ': [0, 0, 0, 0, 0, 0, 0],
  '-': [0, 0, 0, 15, 0, 0, 0],
  '/': [1, 1, 2, 4, 8, 16, 16],
}
function width(c) {
  return c === '.' ? 2 : '1I '.includes(c) ? 3 : 5
}
function type(
  s,
  text,
  x,
  y,
  paint,
  { size = 1, bold = 0, space = 1, slant = 0, center = false, height = size } = {},
) {
  const length = [...text].reduce((w, c) => w + width(c) * size + space + bold, 0) - space
  if (center) x -= Math.floor((length + slant) / 2)
  for (const c of text) {
    const w = width(c)
    for (let j = 0; j < 7 * height; j++) {
      const ink = typeof paint === 'function' ? paint(j / (7 * height - 1)) : paint
      const offset = Math.floor(slant * (1 - j / (7 * height)))
      for (let i = 0; i < w; i++) {
        if (rows[c][Math.floor(j / height)] & (1 << (w - 1 - i)))
          s.box(x + i * size + offset, y + j, size + bold, 1, ink)
      }
    }
    x += w * size + space + bold
  }
}
module.exports = type
