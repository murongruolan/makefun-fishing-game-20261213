// The outfitter sells combinations of a reel and a matched line.
// Increasing test often means less shock absorption, not a flat upgrade.
const rods = [
  ['Willow Wand', 0, 18, 0.09],
  ['Rush Split', 90, 24, 0.17],
  ['Cedar Twin', 180, 31, 0.23],
  ['Tidecaster', 260, 36, 0.35],
  ['Sun Lance', 450, 42, 0.42],
  ['Storm Mast', 760, 52, 0.51]
].map(([name,cost,reach,flex]) => ({
  name, cost, reach, flex, kind:0,
  spec: reach + 'm cast'
}))

const reels = [
  ['Cork / Mono', 0, 6, 0.16, 0.95],
  ['Brass / Silk', 75, 10, 0.18, 1.04],
  ['Pine / Fluoro', 150, 14, 0.1, 1.12],
  ['Sea / Braid', 240, 18, 0.04, 1.24],
  ['Gold / Braid', 390, 24, 0.06, 1.35],
  ['Iron / Fluoro', 650, 36, 0.12, 1.5]
].map(([name,cost,test,stretch,speed]) => ({
  name, cost, test, stretch, speed, kind:1,
  spec: test + ' kg test'
}))

const lures = [
  ['Popper', 0, 0, 2, [0,7], '#ed5a35'],
  ['Gold Fly', 0, 2, 7, [0,2], '#ffcb31'],
  ['Crankbait', 0, 6, 15, [2,3,5], '#44d6ad'],
  ['Spoon', 0, 12, 24, [1,7], '#87caff'],
  ['Mud Worm', 60, 4, 18, [3,4], '#ff9494'],
  ['Squid', 120, 15, 32, [4,5], '#df8bff'],
  ['Heavy Jig', 180, 25, 48, [1,6,7], '#ff9c28'],
  ['Glow Krill', 320, 30, 50, [4,5,6], '#74fff2']
].map(([name,cost,min,max,families,color]) => ({
  name, cost, families, color, band:[min,max], kind:2,
  spec: min + '-' + max + 'm'
}))

const boats = [
  ['Pier', 0, 0, 0],
  ['Drifter', 140, 4, 1],
  ['Sounder', 340, 6, 2],
  ['Echo Sloop', 560, 9, 3]
].map(([name,cost,range,sonar]) => ({
  name, cost, range, sonar, kind:3,
  spec: '+' + range + 'm / S' + sonar
}))

export const gear = [...rods, ...reels, ...lures, ...boats]
  .map((item,id) => ({ ...item, id }))

export function recommendedLure(family,depth) {
  // Prefer a matching pattern, but never recommend fishing thirty metres
  // below the target just because it likes the colour of a deep jig.
  let best
  let penalty = Infinity
  for (const lure of lures) {
    const [lo,hi] = lure.band
    const gap = Math.max(lo-depth,depth-hi,0)
    const mismatch = lure.families.includes(family) ? 0 : 4
    const score = gap*2+mismatch+lure.cost/1000
    if (score < penalty) {
      penalty = score
      best = lure
    }
  }
  return best
}
