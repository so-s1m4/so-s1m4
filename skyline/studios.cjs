// Three little rooms overlooking the same river. Each window is a separate link on GitHub.
const { surface, random, mix, animate } = require('./pixel.cjs')
const props = require('./objects.cjs')
const type = require('./letters.cjs')
const { PI, sin, cos, floor, round, min, max } = Math
const TAU = 2 * PI,
  W = 192,
  H = 151
const s = surface(W, H)
const { box, dot, line, poly, disk, glow, pixels } = s
const ink = 0x060925,
  bg = 0x10143c,
  navy = 0x222858,
  steel = 0x727dba,
  grey = 0x425694,
  ice = 0xe5faff,
  cream = 0xffefb4,
  amber = 0xffaa4d,
  coral = 0xff6452,
  aqua = 0x52eeff,
  mint = 0x5affbc,
  purple = 0xb489ff
const lights = [amber, aqua, mint]
const labels = ['ESCAPE ROOMS', 'SELF-HOSTED CHAT', 'ROBOT SIMULATOR']
const out = __dirname + '/../assets/window-'
function paste(prop, x, y) {
  for (let j = 0; j < prop.h; j++)
    for (let i = 0; i < prop.w; i++) {
      const v = prop.pixels[j * prop.w + i]
      if (v) dot(x + i, y + j, v)
    }
}
function plate(x, y, w, h, c) {
  box(x + 1, y, w - 2, h, c)
  box(x, y + 1, w, h - 2, c)
}
function windowView(room) {
  const r = random(2622 + room),
    int = (n) => floor(n * r())
  const horizon = [0xf67e63, 0x9271e9, 0x589cd5][room]
  const light = lights[room]
  for (let j = 0; j < 91; j++) {
    box(0, j, W, 1, mix(0x0b1542, horizon, (j / 90) ** 1.52))
  }
  for (let i = 0; i < 67; i++) dot(int(W), int(64), i % 4 ? 0x94a2ff : ice)
  for (let i = 0; i < 26; i++) {
    const x = int(W),
      y = 40 + int(35)
    box(x, y, int(39) + 3, 1, mix(pixels[y * W + x], 0xeca5c7, 0.32))
  }
  for (let layer = 0; layer < 3; layer++) {
    for (let x = 0; x < W;) {
      const w = 5 + int(11),
        y = 47 + int(30) + layer * 7
      const wall = [mix(0x3c326e, horizon, 0.25), 0x212367, 0x121741][layer]
      box(x, y, w, 97 - y, wall)
      box(x, y, 1, 97 - y, mix(wall, horizon, 0.4))
      if (!int(4)) {
        box(x + 2, y - 2, w - 4, 2, wall)
        line(x + 3, y, x + 3, y - 9, wall)
        dot(x + 3, y - 10, coral)
      }
      for (let j = y + 2; j < 90; j += 3)
        for (let k = x + 2; k < x + w - 1; k += 3)
          if (!int(3)) box(k, j, 1 + int(2), 1, mix(wall, int(2) ? light : 0xff9aba, 0.68))
      x += w + int(3)
    }
  }
  for (const x of [51, 136]) {
    box(x, 29, 5, 67, ink)
    box(x + 1, 31, 1, 60, grey)
    box(x + 4, 32, 1, 60, 0x444578)
  }
  box(0, 83, W, 4, ink)
  box(0, 83, W, 1, grey)
  for (let x = 0; x < W; x += 19) box(x, 84, 2, 10, bg)
  box(0, 88, W, 14, ink)
  box(0, 89, W, 1, grey)
  // Reflections of the ceiling strips on the window.
  for (const x of [43, 97, 135, 174])
    for (let j = 33; j < 83; j++)
      for (const d of [0, 1, 2, 4, 5, 11]) {
        const v = x + d - floor((j - 33) * 0.68)
        dot(v, j, mix(pixels[W * j + v], 0xaba7ff, 0.095))
      }
  for (let j = 93; j < 128; j++)
    box(0, j, W, 1, mix(mix(0x323575, light, 0.12), 0x0e0e35, (j - 93) / 36))
  box(0, 93, W, 2, ink)
  box(0, 95, W, 1, mix(light, 0x595397, 0.53))
  for (let i = 0; i < 150; i++) {
    const x = int(W),
      y = int(32) + 96
    box(x, y, 1 + int(16), 1, mix(pixels[y * W + x], i % 3 ? ink : light, r() * 0.28))
  }
  for (let x = -15; x < W + 40; x += 32) line(x, 96, x + (x - 96) * 0.35, 129, bg)
  for (const y of [100, 109, 123]) box(0, y, W, 1, bg)
  box(0, 127, W, H - 127, ink)
  box(0, 127, W, 1, grey)
  box(0, 129, W, 1, navy)
  for (const x of [4, 144]) {
    box(x, 130, 44, 2, navy)
    box(x + 2, 130, 14, 1, light)
  }
  type(s, labels[room], 96, 136, mix(ice, light, 0.4), { center: true, bold: 1, space: 2 })
  for (const x of [6, W - 12]) {
    box(x, 139, 6, 1, light)
    box(x, 138, 1, 3, steel)
    box(x + 5, 138, 1, 3, steel)
  }
  box(0, H - 1, W, 1, navy)
  // Upper fascia, stencilled name, trim and two small recessed lamps.
  box(0, 0, W, 30, ink)
  for (let j = 1; j < 27; j++) box(0, j, W, 1, mix(mix(navy, light, 0.13), bg, j / 26))
  box(0, 1, W, 1, mix(steel, light, 0.34))
  for (let x = 0; x < W; x += 5) box(x, 2, 2, 2, navy)
  box(0, 27, W, 1, 0x353663)
  for (let x of [0, 174]) {
    box(x, 30, 18, 71, ink)
    box(x + 2, 30, 14, 66, navy)
    box(x + 3, 31, 2, 64, grey)
    for (let i = 0; i < 7; i++) box(x + 6, 32 + i * 4, 7, 2, bg)
  }
  for (let x of [15, 145]) {
    box(x, 29, 32, 3, ink)
    box(x + 2, 30, 28, 2, light)
    box(x + 4, 30, 24, 1, ice)
    glow(x + 16, 31, 36, 16, light, 0.55)
  }
  const title = ['QUESTCONTROL', 'AI ROUTER', 'BOTBALL LAB'][room]
  const config = { center: true, slant: 4, size: 2, bold: 1, space: room === 1 ? 4 : 2 }
  type(s, title, 95, 9, ink, config)
  type(s, title, 96, 8, mix(light, navy, 0.53), config)
  type(s, title, 96, 6, (k) => mix(0xfffef3, light, max(0, k * 1.52 - 0.46)), config)
}
function controlRoom() {
  // Clock, keypad, emergency key and a dangling wire.
  for (let i = 0; i < 50; i++) dot(17 + i, 30 + round(15 * sin((i * PI) / 50)), ink)
  for (let i = 0; i < 38; i++) dot(144 + i, 30 + round(11 * sin((i * PI) / 38)), ink)
  box(0, 44, 40, 52, ink)
  box(0, 46, 38, 47, 0x443253)
  for (let i = 0; i < 8; i++) {
    box(0, 48 + 6 * i, 38, 1, 0x190f3a)
    for (let j = 0; j < 3; j++) box((i % 2) * 7 + j * 14, 48 + 6 * i, 1, 6, 0x211336)
  }
  plate(5, 52, 31, 16, ink)
  plate(7, 54, 27, 12, 0x490f2c)
  type(s, '0', 9, 56, coral)
  type(s, '5', 15, 56, coral)
  type(s, '02', 22, 56, coral)
  dot(20, 58, cream)
  dot(20, 61, cream)
  plate(9, 70, 21, 24, ink)
  box(11, 71, 17, 21, 0x803a51)
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 3; i++) box(12 + i * 5, 73 + j * 5, 4, 3, j === 3 ? 0xee6052 : 0xde9162)
  box(166, 44, 26, 54, ink)
  box(169, 45, 21, 49, 0x42233f)
  for (let j = 0; j < 13; j++) box(169, 47 + 4 * j, 21, 1, 0x734056)
  line(172, 51, 178, 51, ink)
  disk(175, 51, 2, ink)
  disk(175, 57, 6, ink)
  disk(175, 57, 5, amber)
  disk(175, 57, 3, 0x462133)
  box(173, 62, 5, 17, ink)
  box(174, 61, 3, 16, amber)
  box(174, 61, 1, 16, cream)
  box(177, 70, 4, 3, amber)
  box(177, 75, 5, 3, amber)
  // Striped patch cable curls around the edge of the desk.
  for (const [a, b, u, v] of [
    [121, 108, 165, 108],
    [165, 108, 177, 116],
    [177, 116, 169, 121],
    [169, 121, 161, 121],
    [161, 121, 148, 129],
  ]) {
    for (let j = 0; j < 4; j++) line(a, b + j, u, v + j, ink)
    line(a, b + 1, u, v + 1, 0xb55648)
  }
  glow(83, 100, 92, 42, 0xff603a, 0.61)
  plate(48, 108, 99, 8, ink)
}
function candle(x, y, h, t) {
  const a = round(2 * sin(TAU * t * 4)),
    b = round(sin(TAU * t * 3))
  disk(x, y, 6, ink)
  box(x - 5, y - h, 11, h, 0x8c3d46)
  box(x - 5, y - h, 8, h, 0xf78551)
  box(x - 4, y - h, 2, h - 1, 0xffcc79)
  box(x - 6, y - h, 13, 2, cream)
  box(x, y - h - 2, 1, 3, ink)
  poly(0xff7339, x - 3, y - h - 3, x + a, y - h - 13 + b, x + 3, y - h - 3, x, y - h - 1)
  disk(x, y - h - 5, 2, cream)
  glow(x, y - h - 5, 21, 21, amber, 0.56 + 0.12 * b)
}
function broadcast(f) {
  const t = f / 48
  if (f % 16 >= 8) {
    dot(20, 58, 0x490f2c)
    dot(20, 61, 0x490f2c)
  }
  glow(16, 54, 30, 30, coral, 0.25 + 0.24 * sin(t * TAU * 2))
  for (let i = 0; i < 13; i++) box(61 + 2 * i, 116, 1, 2 + round(sin(i + TAU * t * 3)), 0xa54e59)
  paste(props.radio(f), 39, 31)
  candle(16, 108, 12, t)
  candle(29, 114, 10, (t + 0.5) % 1)
  candle(157, 111, 14, t)
}
function rackRoom() {
  for (let k = 0; k < 2; k++) {
    let x = k ? 155 : -5
    plate(x, 41, 42, 62, ink)
    box(x + 1, 43, 38, 57, 0x2a3567)
    for (let j = 0; j < 5; j++) {
      let y = 45 + 11 * j
      plate(x + 2, y, 36, 10, ink)
      box(x + 3, y, 32, 1, steel)
      box(x + 3, y + 1, 32, 7, navy)
      for (let i = 0; i < 5; i++) box(x + 5 + 3 * i, y + 2, 2, 5, ink)
      box(x + 21, y + 2, 12, 5, ink)
    }
    for (let i = 0; i < 3; i++) {
      let a = 8 + 6 * i + k * 166
      for (let j = 0; j < 4; j++) line(a + j, 30, a + j, 42, ink)
      line(a + 1, 31, a + 1, 41, [purple, grey, coral][i])
    }
    box(x + 6, 103, 30, 2, ink)
  }
  for (let i = 0; i < 3; i++) {
    const x = 18 + 7 * i
    const c = [0x414fc5, 0xbf4f79, 0x1ca3af][i]
    for (let j = 0; j < 3; j++) {
      line(x, 91 + j, x + 5, 110 + i * 3 + j, ink)
      line(x + 5, 110 + i * 3 + j, 79, 110 + i * 3 + j, ink)
    }
    line(x + 1, 91, x + 6, 111 + i * 3, c)
    line(x + 6, 111 + i * 3, 80, 111 + i * 3, c)
  }
  glow(94, 103, 93, 33, aqua, 0.46)
  plate(48, 104, 75, 11, ink)
  // Diskettes
  for (let j = 0; j < 2; j++) {
    const x = 145 + j * 7,
      y = 109 + j * 4
    poly(ink, x, y, x + 19, y, x + 26, y + 11, x + 7, y + 11)
    poly(j ? purple : 0x5886e9, x + 2, y + 1, x + 18, y + 1, x + 23, y + 9, x + 7, y + 9)
    box(x + 6, y + 2, 11, 2, ink)
    box(x + 10, y + 6, 9, 3, ice)
    box(x + 11, y + 7, 5, 1, steel)
  }
}
function route(f) {
  for (let k = 0; k < 2; k++)
    for (let j = 0; j < 5; j++) {
      const x = 17 + k * 160,
        y = 49 + j * 11
      for (let i = 0; i < 3; i++)
        box(
          x + i * 4,
          y,
          2,
          2,
          (floor(f / 4) + i * 2 + j * 3 + k) % 8 < 4 ? (i === 2 ? amber : aqua) : grey,
        )
    }
  paste(props.terminal(f), 41, 31)
}
function lab() {
  // A steel-framed test table with depth markings, a belt and the drop zone.
  for (let k = 0; k < 2; k++) {
    let x = k ? 177 : 1
    box(x, 33, 14, 64, ink)
    box(x + 1, 33, 12, 62, 0x263e60)
    for (let j = 0; j < 8; j++) {
      box(x + 3, 35 + j * 8, 8, 4, 0x0c1538)
      box(x + 4, 39 + j * 8, 6, 1, steel)
    }
    for (let j = 0; j < 7; j++) {
      box(k ? 168 : 16, 48 + 6 * j, j % 2 ? 4 : 8, 1, 0x89d7dd)
    }
  }
  glow(134, 94, 69, 55, 0x12e9b5, 0.46)
  for (let j = 0; j < 6; j++) {
    const x = 17 + j * 31
    line(x, 95, x - 12 + j * 4, 126, 0x32809b)
  }
  for (let y of [98, 104, 112, 123]) box(0, y, W, 1, 0x2b758b)
  plate(96, 108, 76, 15, ink)
  box(100, 109, 68, 1, steel)
  for (let i = 0; i < 4; i++) box(135 + i * 10, 107, 6, 2, mint)
  for (let k = 0; k < 2; k++) {
    let x = k ? 166 : 102
    disk(x, 115, 5, grey)
    disk(x, 115, 3, ink)
    disk(x, 115, 1, aqua)
  }
  for (let j = 0; j < 17; j++) {
    let x = j * 11
    poly(0xc2863c, x + 3, 124, x + 8, 124, x + 5, 127, x, 127)
  }
  box(131, 41, 38, 19, ink)
  box(133, 43, 34, 15, 0x193351)
  type(s, '60', 137, 44, mint, { height: 2, size: 2 })
}
function wheel(x, y, t) {
  disk(x, y, 12, ink)
  disk(x, y, 10, navy)
  for (let j = 0; j < 10; j++) {
    const a = (j * TAU) / 10 + t
    line(x + 9 * cos(a), y + 9 * sin(a), x + 10 * cos(a + 0.19), y + 10 * sin(a + 0.19), steel)
  }
  disk(x, y, 8, ink)
  disk(x, y, 6, 0xc0e0ec)
  disk(x, y, 4, grey)
  disk(x, y, 2, ink)
  dot(x - 1, y - 1, mint)
}
function cargo(x, y) {
  // The tip of each fork passes behind the cube.
  const left = x - 12,
    top = y - 25
  poly(
    ink,
    left,
    top + 5,
    left + 6,
    top,
    left + 25,
    top,
    left + 25,
    y - 4,
    left + 19,
    y + 1,
    left,
    y + 1,
  )
  poly(
    0xff9a32,
    left + 1,
    top + 6,
    left + 7,
    top + 1,
    left + 24,
    top + 1,
    left + 24,
    y - 5,
    left + 18,
    y - 1,
    left + 1,
    y - 1,
  )
  poly(cream, left + 2, top + 5, left + 7, top + 1, left + 23, top + 1, left + 18, top + 5)
  poly(0xc64240, left + 19, top + 6, left + 24, top + 2, left + 24, y - 5, left + 19, y - 1)
  box(left + 1, top + 6, 17, 1, 0xffdd72)
  box(left + 1, top + 7, 1, 17, amber)
  box(left + 3, top + 8, 13, 14, 0xef582c)
  box(left + 5, top + 10, 9, 10, 0xff8a30)
  disk(left + 9, top + 15, 3, cream)
}
function delivery(f) {
  const t = ((f + 28) % 96) / 96
  function phase(a, b) {
    const u = max(0, min(1, (t - a) / (b - a)))
    return 0.5 - 0.5 * cos(PI * u)
  }
  const drive = phase(0.15, 0.43) - phase(0.63, 0.91)
  const lift = round(24 * (phase(0.03, 0.17) - phase(0.43, 0.58)))
  const x = 43 + round(drive * 44),
    y = 112,
    hand = x + 41,
    grip = y - 14 - lift
  const cubeX = 104 + round((phase(0.15, 0.43) - phase(0.72, 0.97)) * 44)
  for (let j = 0; j < 5; j++)
    box(108 + ((j * 10 + 50 - round(44 * phase(0.72, 0.97))) % 50), 112, 5, 6, navy)
  const delivered = t > 0.55 && t < 0.72
  if (delivered) {
    box(133, 43, 34, 15, 0x193351)
    glow(148, 100, 40, 32, mint, 0.61)
    for (let j = 0; j < 2; j++) {
      line(139, 49 + j, 144, 54 + j, mint)
      line(144, 54 + j, 156, 45 + j, mint)
    }
  }
  plate(x - 34, y - 3, 72, 5, ink)
  // Telescoping mast with a pair of steel forks.
  box(x + 22, 49, 12, 57, ink)
  box(x + 24, 51, 7, 48, steel)
  box(x + 26, 51, 3, 46, navy)
  for (let j = 0; j < 9; j++) box(x + 24, 53 + j * 5, 2, 2, ice)
  plate(x + 20, grip - 9, 24, 17, ink)
  box(x + 22, grip - 7, 20, 10, grey)
  box(x + 25, grip - 6, 17, 2, ice)
  box(hand - 2, grip - 14, 6, 25, ink)
  box(hand, grip - 12, 2, 22, amber)
  const reach = round(20 * (phase(0, 0.045) - phase(0.58, 0.63)))
  box(hand + 1, grip + 9, reach, 5, ink)
  box(hand + 1, grip + 10, reach, 2, ice)
  cargo(cubeX, 109 - lift)
  // Sensor head, camera lenses and sprung aerial.
  const hy = 49 + round(1.2 * sin(4 * TAU * t))
  line(x - 10, hy + 4, x - 16, hy - 8, ink)
  line(x - 11, hy + 4, x - 17, hy - 8, ice)
  disk(x - 17, hy - 8, 4, ink)
  disk(x - 17, hy - 8, 2, coral)
  glow(x - 17, hy - 8, 12, 11, coral, 0.52 + 0.4 * cos(6 * TAU * t))
  box(x - 11, hy + 23, 22, 16, ink)
  box(x - 7, hy + 28, 12, 4, grey)
  plate(x - 27, hy, 49, 30, ink)
  plate(x - 25, hy + 2, 45, 26, steel)
  plate(x - 23, hy + 2, 43, 23, 0xd3e0fa)
  box(x - 19, hy + 2, 35, 2, ice)
  plate(x - 13, hy + 5, 31, 18, ink)
  plate(x - 11, hy + 6, 28, 15, 0x0b2541)
  for (let j = 0; j < 3; j++) box(x - 22, hy + 9 + j * 3, 6, 2, grey)
  for (const i of [-5, 9]) {
    const h = t > 0.83 && t < 0.87 ? 2 : 8
    plate(x + i, hy + 14 - floor(h / 2), 5, h, delivered ? cream : mint)
    glow(x + i + 2, hy + 14, 11, 10, aqua, 0.42)
  }
  plate(x - 31, 78, 59, 25, ink)
  plate(x - 29, 80, 54, 18, 0xc55432)
  plate(x - 29, 80, 50, 12, amber)
  box(x - 26, 80, 45, 2, cream)
  box(x - 34, 87, 9, 7, ink)
  box(x - 33, 88, 3, 4, coral)
  for (let i = 0; i < 4; i++) box(x - 10 + i * 5, 85, 3, 5, 0x612d34)
  wheel(x - 17, y - 11, drive * 4)
  wheel(x + 16, y - 11, drive * 4)
}
// On a phone the three windows stack. Move each sign beside its room with its caption.
function narrow(i) {
  const banner = surface(390, 105),
    r = random(13 + i),
    int = (n) => floor(n * r())
  const light = lights[i]
  const wall = mix(0x161b47, light, 0.12)
  for (let j = 0; j < 105; j++) banner.box(W, j, 198, 1, mix(ink, wall, (j / 102) ** 1.2))
  for (let a = 0; a < 37; a++) banner.dot(W + int(197), int(82), mix(ink, light, 0.22 + r() * 0.32))
  banner.glow(293, 90, 121, 54, light, 0.15)
  for (let x = W; x < 390;) {
    const y = 77 + int(18),
      w = 3 + int(10)
    banner.box(x, y, w, 104 - y, ink)
    if (!int(4)) {
      banner.box(x + 2, y - 4, 1, 6, ink)
      banner.dot(x + 2, y - 5, coral)
    }
    for (let k = 0; k < 6; k++)
      banner.box(x + int(w), y + int(22), 1 + int(2), 1, mix(ink, k % 4 ? light : coral, r() * 0.63))
    x += w + 1
  }
  banner.box(W, 97, 198, 9, ink)
  for (let x = W; x < 390; x += 11) banner.box(x, 98, int(8) + 2, 1, mix(ink, light, r() * 0.68))
  banner.box(W, 1, 198, 1, grey)
  banner.box(W, 3, 198, 1, navy)
  banner.box(386, 2, 2, 95, navy)
  banner.box(194, 1, 3, 95, bg)
  banner.box(195, 1, 1, 94, grey)
  for (const x of [201, 381])
    for (const y of [8, 91]) {
      banner.disk(x, y, 2, ink)
      banner.disk(x, y, 1, steel)
    }
  const title = ['QUESTCONTROL', 'AI ROUTER', 'BOTBALL LAB'][i]
  const style = { center: true, slant: 5, size: 2, height: 3, bold: 1, space: i === 1 ? 4 : 2 }
  type(banner, title, 291, 24, ink, style)
  type(banner, title, 292, 22, mix(light, navy, 0.49), style)
  type(banner, title, 292, 20, (k) => mix(0xfffef3, light, max(0, k * 1.52 - 0.46)), style)
  type(banner, labels[i], 292, 54, 0xc0cfee, {
    center: true,
    size: 2,
    space: 1,
  })
  return banner
}
function room(i, name, frames, prepare, render) {
  windowView(i)
  prepare()
  const base = pixels.slice()
  const banner = narrow(i)
  function frame(f) {
    pixels.set(base)
    render(f)
  }
  animate(s, out + name, frames, 70, 2, frame)
  animate(
    banner,
    out + name + '-small',
    frames,
    70,
    2,
    (f) => {
      frame(f)
      for (let j = 0; j < banner.h; j++) {
        const row = (30 + j) * W
        banner.pixels.set(pixels.subarray(row, row + W), j * banner.w)
      }
    },
    false,
  )
}
room(0, 'quest-control', 48, controlRoom, broadcast)
room(1, 'ai-router', 64, rackRoom, route)
room(2, 'botball', 96, lab, delivery)
