const ride = require('./ride.cjs')
const { surface, random, mix } = require('./pixel.cjs')
const { PNG } = require('pngjs')
const fs = require('node:fs')
const { sin, round, floor } = Math

function paint(portrait) {
  const w = portrait ? 288 : 480,
    h = portrait ? 640 : 270,
    scale = portrait ? 5 : 8
  const start = portrait ? 265 : 66,
    top = portrait ? 286 : 49
  const bg = ride(31, portrait ? 350 : 246)
  const { pixels, dot, box, glow } = surface(w, h)
  const rng = random(826),
    int = (n) => floor(n * rng())
  for (let j = 0; j < top; j++) {
    const k = j / top
    const c = mix(0x02041a, 0x050b2d, k * k)
    for (let x = 0; x < w; x++) {
      const v = bg.pixels[x + start]
      dot(x, j, mix(c, (v & 255) < 100 && v >> 16 < 90 ? v : bg.pixels[x + start + 1], k ** 3))
    }
  }
  for (let y = 0; y < 206; y++)
    pixels.set(bg.pixels.subarray(bg.w * y + start, bg.w * y + start + w), (y + top) * w)
  for (let y = top + 206; y < h; y++)
    box(0, y, w, 1, mix(0x080a22, 0x020315, (y - top - 206) / (h - top - 206)))
  // Stars fade behind the time on a phone lock screen.
  if (portrait) {
    glow(76, 240, 269, 138, 0x2d1f87, 0.7)
    glow(245, 198, 150, 122, 0x233d87, 0.6)
    glow(92, top + 45, 249, 69, 0x1d2265, 0.2)
    for (let i = 0; i < 7200; i++) {
      let x = int(w),
        y = round(280 - 0.32 * x + sin(x / 48) * 9 + int(60) + int(60) - 60)
      const a = y * w + x
      dot(x, y, mix(pixels[a], 0x927cdb, rng() ** 5 * 0.23))
    }
  }
  for (let i = 0; i < (portrait ? 473 : 147); i++) {
    const x = int(w),
      y = int(top + 18),
      a = portrait && y < 131 ? 0.37 : 1
    const col = mix(0x34346a, i % 4 ? 0x99cbff : 0xffced6, rng() * a)
    if (i % 34 === 0) {
      glow(x, y, 8, 7, col, 0.4)
      box(x - 1, y, 3, 1, mix(col, 0x212656, 0.65))
      box(x, y - 1, 1, 3, mix(col, 0x212656, 0.65))
    }
    dot(x, y, col)
  }
  function meteor(x, y, len) {
    for (let i = 0; i < len; i++) {
      const u = x + i,
        v = y - round(i * 0.37),
        a = v * w + u
      dot(u, v, mix(pixels[a], 0xceeeff, (1 - i / len) ** 1.5))
    }
    glow(x, y, 8, 6, 0x96aaff, 0.46)
    dot(x, y, 0xffffff)
  }
  if (portrait) {
    meteor(145, 232, 99)
    meteor(59, 274, 49)
    meteor(79, 281, 28)
    // Light streaks and a low foreground guardrail.
    for (let i = 0; i < 67; i++) {
      const y = top + 210 + int(47)
      box(int(w), y, 6 + int(36), 1, mix(0x060b25, 0x253567, rng() * 0.55))
    }
    box(0, top + 246, w, 3, 0x090c2c)
    box(0, top + 246, w, 1, 0x453055)
    for (let x = -42; x < w; x += 105) {
      box(x, top + 246, 59, 1, 0xf86562)
      box(x, top + 247, 48, 1, 0x813757)
      glow(x + 21, top + 247, 64, 10, 0xdc3040, 0.44)
      box(x + 61, top + 246, 8, 1, 0xffac73)
    }
    box(0, top + 253, w, 3, 0x03051a)
    box(0, top + 256, w, 1, 0x0f1540)
  } else meteor(146, 49, 86)
  const png = new PNG({ width: w * scale, height: h * scale })
  for (let y = 0; y < png.height; y++)
    for (let x = 0; x < png.width; x++) {
      png.data.writeUInt32BE(
        pixels[floor(y / scale) * w + floor(x / scale)] * 256 + 255,
        (y * png.width + x) * 4,
      )
    }
  const dst = __dirname + '/../assets/' + (portrait ? 'phone' : 'desktop') + '.png'
  fs.writeFileSync(dst, PNG.sync.write(png, { colorType: 2, deflateLevel: 9 }))
}
paint(false)
paint(true)
