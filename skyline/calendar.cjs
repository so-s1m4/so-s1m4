const fs = require('node:fs')
const { execFileSync } = require('node:child_process')

// Only use the totals shown to signed-out visitors, never repository metadata.
function publicDays(user) {
  if (!/^[\w-]+$/.test(user)) throw Error('Invalid login')
  const html = execFileSync(
    'curl',
    ['-fsSL', '--retry', '2', 'https://github.com/users/' + user + '/contributions'],
    { encoding: 'utf8' },
  )
  const values = new Map(
    Array.from(
      html.matchAll(
        /<tool-tip [^>]*for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on /g,
      ),
      (m) => [m[1], m[2] === 'No' ? 0 : Number(m[2].replace(/,/g, ''))],
    ),
  )
  const days = Array.from(
    html.matchAll(/<td [^>]*data-date="([\d-]+)" id="(contribution-day-component-[\d-]+)"/g),
    (m) => ({ date: m[1], count: values.get(m[2]) }),
  ).sort((a, b) => a.date.localeCompare(b.date))
  const total = html.match(
    /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?/i,
  )
  if (
    days.length < 360 ||
    !total ||
    Number(total[1].replace(/,/g, '')) !== days.reduce((n, d) => n + d.count, 0)
  )
    throw Error('Could not verify the public activity totals')
  const closed = days.slice(-121, -1)
  closed.forEach((d, i) => {
    if (
      !Number.isInteger(d.count) ||
      d.count < 0 ||
      Date.parse(d.date) - Date.parse(closed[0].date) !== i * 86400000
    )
      throw Error('Invalid day ' + d.date)
  })
  return {
    login: user,
    start: closed[0].date,
    end: closed.at(-1).date,
    counts: closed.map((d) => d.count),
  }
}
const series = publicDays('so-s1m4')
console.log(
  series.start,
  series.end,
  series.counts.reduce((x, y) => x + y, 0),
)
fs.writeFileSync(__dirname + '/days.json', JSON.stringify(series) + '\n')
