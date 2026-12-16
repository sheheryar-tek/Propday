import fs from 'node:fs'
const a = fs.readFileSync('src/components/CookieBanner.tsx', 'utf8')
const b = fs.readFileSync('C:/Users/Super/Downloads/propday-site (1)/propday-site/index.html', 'utf8')
const grab = (s) => s.match(/we.d also/)[0]
console.log([...grab(a)].map((c) => c.codePointAt(0)))
console.log([...grab(b)].map((c) => c.codePointAt(0)))
