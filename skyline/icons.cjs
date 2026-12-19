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
const sprites = {}
function sprite(name, rows) {
  const shape = []
  sprites[name] = shape
  const img = require.main === module ? new PNG({ width: 80, height: 80 }) : null
  const top = Math.floor((20 - rows.length) / 2)
  for (const [j, row] of rows.entries()) {
    if (row.length > 20) throw Error(row)
    const left = Math.floor((20 - row.length) / 2)
    for (let i = 0; i < row.length; i++) {
      if (row[i] === '.') continue
      const col = palette[row[i]]
      if (col === undefined) throw Error('Undefined color for ' + name)
      shape.push([left + i, top + j, col])
      if (!img) continue
      for (let v = 0; v < 4; v++)
        for (let u = 0; u < 4; u++) {
          const x = 4 * (left + i) + u,
            y = 4 * (top + j) + v
          img.data.writeUInt32BE(col * 256 + 255, (80 * y + x) * 4)
        }
    }
  }
  if (img) fs.writeFileSync(__dirname + '/../assets/' + name + '.png', PNG.sync.write(img))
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
sprite('badge', [
  '........####........',
  '.......#wsss#.......',
  '..#####ws##bs#####..',
  '.#wccccs####saaaaa#.',
  '#wccaaaaaaaaaaaaabb#',
  '#ca##############ab#',
  '#ca#wwwwwwwwwwws#ab#',
  '#ca#ww###wwwwwws#ab#',
  '#ca#w#bbb#wbbwws#ab#',
  '#ca#w#bbb#wwwwws#ab#',
  '#ca#ww###wwbbbsw#ab#',
  '#ca#wwwwwwwwwwws#ab#',
  '#ca#w#aaa#wbbwws#ab#',
  '#ca##aaaaa#wwwws#ab#',
  '#ca##############ab#',
  '#caabbbbbbbbbbbbbbb#',
  '.#bbbbbbbbbbbbbbbb#.',
  '..################..',
])
sprite('code', [
  '..........####......',
  '.........#wlyy#.....',
  '........#wlyo#......',
  '.......#wlyo#.......',
  '......#wlyo####.....',
  '.....#wlyyooooo#....',
  '....#wlyo######o#...',
  '...#wlyo#......#k#..',
  '..#wlyo#.##########.',
  '.#wlyo#.#wwwwwwwwss#',
  '.#lyoo#.#ssssssssbb#',
  '..#yooo#.##########.',
  '...#yooo#......#o#..',
  '....#yooo######ok#..',
  '.....#yooooooooo#...',
  '......#yooooook#....',
  '.......########.....',
])
sprite('disks', [
  '.....#############..',
  '....#u#wwwwwwws#up#.',
  '...#up#wwwwwwws#up#.',
  '..##############pp#.',
  '.#fuu#wwwwwws#uu#p#.',
  '#fuuu#wwwwwws#uu#p#.',
  '#uupu#wwssssb#uu#p#.',
  '#uupu#########uu#p#.',
  '#uuppuuuuuuuuuup#p#.',
  '#uuppppppppppppp#p#.',
  '#upp##########pp#p#.',
  '#up#uupppppppp#p#p#.',
  '#up#wwwwwwwwws#p##..',
  '#up#wwssssssws#p#...',
  '#up#wwwwwwwwws#p#...',
  '#up#wwsssswwws#p#...',
  '#pp#wwwwwwwwws#p#...',
  '.###############....',
])
sprite('bot', [
  '......##............',
  '.....#RR#...........',
  '......##............',
  '.......#............',
  '...##############...',
  '..#wwwwwwwwwwwwws#..',
  '..#wss##########s#..',
  '..#ws#nmmnnnmmn#s#..',
  '..#ws#nmmnnnmmn#s#..',
  '..#ws#nmmnnnmmn#s#..',
  '..#wss##########s#..',
  '..#ssssssssssssss#..',
  '...##############...',
  '.##ylyyyyyyyyyyyo##.',
  '.#oyoo#o#o#o#ooook#.',
  '.##################.',
  '##bbsb##....##bbsb##',
  '#sbwwbs#....#sbwwbs#',
  '.#bbbs#......#bbbs#.',
  '..####........####..',
])

module.exports = sprites
