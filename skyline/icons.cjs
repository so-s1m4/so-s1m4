const { PNG } = require('pngjs')
const fs = require('node:fs')

// The original-size sprites are 20 px square. Dots are transparent.
const palette = {
  '#': 0x080c28,
  n: 0x242952,
  b: 0x304587,
  s: 0x839acb,
  w: 0xe1f6ff,
  c: 0x50e5ff,
  a: 0x2092ce,
  p: 0x8856df,
  u: 0xbb8bff,
  f: 0xf0c9ff,
  r: 0xb33755,
  R: 0xff674f,
  o: 0xff9a41,
  y: 0xffd66a,
  l: 0xfff3c9,
  g: 0x29b38a,
  m: 0x7affcc,
  k: 0xac6033,
}
function sprite(name, rows) {
  const img = new PNG({ width: 80, height: 80 })
  for (const [j, row] of rows.entries()) {
    if (row.length > 20) throw Error(row)
    for (let i = 0; i < row.length; i++) {
      if (row[i] === '.') continue
      const col = palette[row[i]]
      if (col === undefined) throw Error('Undefined color for ' + name)
      for (let v = 0; v < 4; v++)
        for (let u = 0; u < 4; u++) {
          const x = 4 * (i + Math.floor((20 - row.length) / 2)) + u,
            y = 4 * (j + Math.floor((20 - rows.length) / 2)) + v
          img.data.writeUInt32BE(col * 256 + 255, (80 * y + x) * 4)
        }
    }
  }
  fs.writeFileSync(__dirname + '/../assets/' + name + '.png', PNG.sync.write(img))
}
sprite('satchel', [
  '.......######.......',
  '......##oRRr##......',
  '......#r####r#......',
  '....############....',
  '...#wccccccaaaan#...',
  '..#wccaaaaaaabbbn#..',
  '..#ccaayyyyyaabbb#..',
  '..#can#kkkkk#anbb#..',
  '.##ca##########bb##.',
  '#n#cbccccccccbabb#n#',
  '#b#ba#########aab#b#',
  '#b#b#wwccccccb#bb#b#',
  '#s#b#caaaayaaa#bb#s#',
  '#b#b#aaaayyyaa#bb#b#',
  '#n#b#baaaaaabb#bn#n#',
  '.###nbbbbbbbbbbn###.',
  '...##############...',
])
sprite('arcade', [
  '.....####..####.....',
  '...##uuff##fuuu##...',
  '..#ffuuuuuuuuuuup#..',
  '.#uuuu#uuuuuuufup#..',
  '.#uuu###uuuuu#y#up#.',
  '.#uu#####upp#m#R#p#.',
  '#puuu###pnnpp#c#upp#',
  '#puuuu#punnuppupppp#',
  '#ppunnnpuuuupnnnupp#',
  '#punnnnnuppunnnnnup#',
  '#pnnbbnn####nnbbnnp#',
  '#ppnnnn#....#nnnnpp#',
  '#npppp#......#ppppn#',
  '.#nnn#........#nnn#.',
  '..###..........###..',
])
sprite('contest', [
  '....############....',
  '...#wwwwwwwwwwws#...',
  '...#snnnnnnnnnnb#...',
  '...#snc#R#y#gnnb#...',
  '...#s##########b#...',
  '...#s#nnnnnnnn#b#...',
  '...#s#nmnngnmn#b#...',
  '...#s#mnnmnnnm#b#...',
  '...#s#nmnmnnmn#b#...',
  '...#s#nngnnnnn#b#...',
  '...#s##########b#...',
  '..#wwwwwwwwwwwwws#..',
  '.#ssbsbsbsbsbsbsss#.',
  '#ssbsbsbssssbsbsbss#',
  '#bbbbbbbbbbbbbbbbbb#',
  '.##################.',
])
sprite('cup', [
  '...##############...',
  '...#lyyyyyyyyyyo#...',
  '.###yllloooooook###.',
  '#yy#lyyoyyyyyook#oo#',
  '#o##lyyyyyyyyook##o#',
  '#o.#lyyyllyyyook#.o#',
  '#o.##yyyyyyyoo##.#o#',
  '.#o##oyyyyyyo#.#oo#.',
  '..#oo#oyyyook##ok#..',
  '...####oyyook####...',
  '......##oyok##......',
  '........#yo#........',
  '........#yo#........',
  '......##oyok##......',
  '.....##########.....',
  '....#nnnyyyynnn#....',
  '....#bbbllllbbb#....',
  '....############....',
])
sprite('certificate', [
  '...##############...',
  '..#wwwwwwwwwwwwss#..',
  '..#wssssssssssswb#..',
  '..#wswwwwwwwwwswb#..',
  '..#wswbbbbbbbwswb#..',
  '..#wswwwwwwwwwswb#..',
  '..#wswbbbbwwwpswb#..',
  '..#wswwwwwww###wb#..',
  '..#wswbbwww#yyy#b#..',
  '..#wswwwww#ylyyo##..',
  '..#wssssss#yyoyo##..',
  '..#wwwwwwww#ooo#b#..',
  '...########R###r#...',
  '..........#Rr#Rr#...',
  '.........#RRr#rRr#..',
  '.........#r##.##r#..',
  '.........##.....##..',
])
