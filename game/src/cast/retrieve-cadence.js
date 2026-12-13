// Horizontal excursion is in pixels; lift is in metres. The very same
// depth sample drives the portrait's nose, the line end and the bite table.
export const retrieves = [
  { key:'z', name:'Steady', hint:'Smooth swim · surface feeders' },
  { key:'x', name:'Twitch', hint:'Short darts · reef hunters' },
  { key:'c', name:'Jig', hint:'Vertical hops · shelf hunters' }
]

export function cadenceOf(book) {
  return retrieves[book.cadence] || retrieves[0]
}

export function selectRetrieve(s,index) {
  if (!retrieves[index] || s.page) return false
  if (!['idle','aim','flight','soak'].includes(s.mode)) return false
  s.book.cadence = index
  if (s.cast) s.cast.cadence = index
  s.message = retrieves[index].hint
  s.notice = 1.8
  return true
}

export function motion(cast) {
  // Retain the sink target as the baseline: jig hops never accumulate.
  const time = cast.age
  let dx, lift
  switch (cast.cadence) {
    case 1: {
      // Paired flicks, then a long pause for a pursuing snapper.
      const beat = time%1.6
      const flick = Math.max(0,1-Math.abs(beat-0.16)*6)
      const echo = Math.max(0,1-Math.abs(beat-0.51)*5)
      dx = 36*flick - 26*echo
      lift = 0.7*flick + 1.1*echo
      break
    }
    case 2: {
      const beat = time%1.8 / 1.8
      const bounce = beat<0.22 ? beat/0.22 : (1-beat)/0.78
      dx = 6*Math.sin(time*5)
      lift = Math.min(4.2,cast.depth*0.8)*bounce
      break
    }
    default:
      dx = 23*Math.sin(time*1.8)
      lift = 0.17*(1+Math.sin(time*3.6))
  }
  cast.dx = dx
  cast.offer = Math.max(0,cast.depth-lift)
}
