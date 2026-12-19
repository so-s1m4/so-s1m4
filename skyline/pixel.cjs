const fs = require('node:fs')
const { PNG } = require('pngjs')
const { GIFEncoder, quantize } = require('gifenc')
const { max, min, round, floor, sqrt, abs } = Math

function random(seed) {
  return () => (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296
}

function mix(a, b, t) {
  t = max(0, min(1, t))
  const r = round((a >> 16) * (1 - t) + (b >> 16) * t)
  const g = round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t)
  const bl = round((a & 255) * (1 - t) + (b & 255) * t)
  return (r << 16) + (g << 8) + bl
}

function surface(w, h) {
  const pixels = new Uint32Array(w * h)
  function dot(x, y, c) {
    x = round(x)
    y = round(y)
    if (x >= 0 && x < w && y >= 0 && y < h) pixels[y * w + x] = c
  }
  function box(x, y, a, b, c) {
    x = round(x)
    y = round(y)
    const l = max(x, 0),
      r = min(x + a, w)
    if (l >= r) return
    for (let i = max(0, y); i < min(h, y + b); i++) pixels.fill(c, i * w + l, i * w + r)
  }
  function line(x1, y1, x2, y2, c) {
    const n = max(1, abs(x2 - x1), abs(y2 - y1))
    for (let i = 0; i <= n; i++) dot(x1 + (i * (x2 - x1)) / n, y1 + (i * (y2 - y1)) / n, c)
  }
  function poly(c, ...xy) {
    const ys = xy.filter((_, i) => i % 2)
    for (let y = min(...ys); y < max(...ys); y++) {
      const scan = []
      for (let i = 0; i < xy.length; i += 2) {
        const j = (i + 2) % xy.length
        const a = xy[i + 1],
          b = xy[j + 1]
        if ((a <= y && b > y) || (b <= y && a > y))
          scan.push(xy[i] + ((y - a) * (xy[j] - xy[i])) / (b - a))
      }
      scan.sort((a, b) => a - b)
      for (let i = 0; i < scan.length; i += 2) line(round(scan[i]), y, round(scan[i + 1]), y, c)
    }
  }
  function disk(x, y, r, c) {
    for (let j = -r; j <= r; j++) {
      const l = floor(sqrt(r * r - j * j))
      box(x - l, y + j, l * 2 + 1, 1, c)
    }
  }
  function glow(x, y, rx, ry, col, opacity = 1) {
    for (let i = max(0, floor(y - ry)); i <= min(h - 1, y + ry); i++) {
      for (let j = max(0, floor(x - rx)); j <= min(w - 1, x + rx); j++) {
        const d = ((j - x) / rx) ** 2 + ((i - y) / ry) ** 2
        if (d > 1) continue
        const k = i * w + j
        pixels[k] = mix(pixels[k], col, opacity * (1 - sqrt(d)) ** 2)
      }
    }
  }
  function rgba() {
    const a = Buffer.alloc(w * h * 4)
    for (let i = 0; i < w * h; i++) a.writeUInt32BE(pixels[i] * 256 + 255, i * 4)
    return a
  }
  return { w, h, pixels, dot, box, line, poly, disk, glow, rgba }
}

// Keep one stable palette for the loop. Encode only changed pixels after frame one.
function animate(s, name, frames, delay, scale, draw, cutout = false) {
  const { w, h } = s,
    encoder = GIFEncoder()
  const lookup = new Map()
  // A fixed silhouette keeps the holes in the ticket stubs without redrawing the entire ticket.
  const redraw = cutout && cutout !== 'fixed'
  let colors, prev
  for (let f = 0; f < frames; f++) {
    draw(f)
    if (!f) {
      const img = s.rgba()
      if (cutout) for (let i = 0; i < w * h; i++) if (!s.pixels[i]) img[i * 4 + 3] = 0
      const out = new PNG({ width: w * scale, height: h * scale })
      for (let i = 0; i < out.height; i++)
        for (let j = 0; j < out.width; j++) {
          const idx = (floor(i / scale) * w + floor(j / scale)) * 4
          out.data.writeUInt32BE(img.readUInt32BE(idx), (i * out.width + j) * 4)
        }
      fs.writeFileSync(name + '.png', PNG.sync.write(out))
      colors = quantize(new Uint8Array(img), 250)
      while (colors.length < 250) colors.push([0, 0, 0])
      colors.push(
        [255, 248, 213],
        [231, 251, 255],
        [94, 234, 255],
        [252, 100, 71],
        [119, 170, 255],
        [0, 0, 0],
      )
    }
    const idx = new Uint8Array(w * h),
      delta = new Uint8Array(idx.length * scale * scale).fill(255)
    for (let i = 0; i < idx.length; i++) {
      const col = s.pixels[i]
      if (cutout && col === 0) continue
      let k = lookup.get(col)
      if (k === undefined) {
        let best = Infinity
        for (let n = 0; n < 255; n++) {
          const [r, g, b] = colors[n]
          const d = (r - (col >> 16)) ** 2 + (g - ((col >> 8) & 255)) ** 2 + (b - (col & 255)) ** 2
          if (d < best) {
            best = d
            k = n
          }
        }
        lookup.set(col, k)
      }
      idx[i] = k
      if (!redraw && prev && prev[i] === k) continue
      const start = (floor(i / w) * w * scale + (i % w)) * scale
      for (let j = 0; j < scale; j++) {
        const offset = start + j * w * scale
        delta.fill(k, offset, offset + scale)
      }
    }
    encoder.writeFrame(delta, w * scale, h * scale, {
      palette: f ? undefined : colors,
      transparent: true,
      transparentIndex: 255,
      dispose: redraw ? 2 : 1,
      delay,
      repeat: 0,
    })
    prev = idx
  }
  encoder.finish()
  fs.writeFileSync(name + '.gif', encoder.bytes())
}
module.exports = { surface, animate, random, mix }
