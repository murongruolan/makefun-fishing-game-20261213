// Every portrait uses a common nose, eye line and tail stock coordinate
// system. Families can extend beyond it (bill, trailing fins and filaments).
const pigments = [
  ['#092359','#1287cd','#74f8ff','#ffc859'],
  ['#983429','#ef8235','#ffda47','#bc4231'],
  ['#053f54','#31a58d','#b3ef7f','#f89946'],
  ['#6b1851','#e04754','#ffad66','#ffcc3a'],
  ['#293365','#658cc0','#bff9ff','#fb7759']
]

export function anatomicalPainter(families, stipple) {
  return function portrait(p, species, x, y, size, angle, t, flip = false, shadow = false) {
    const [dark,mid,bright,accent] = pigments[species.tint]
    const phase = t * 4 + species.id * 0.83
    const swing = Math.sin(phase)
    const variation = (species.id % 5) / 5
    const scale = size / 220
    const sy = 0.94 + variation * 0.14
    const tone = color => shadow || color
    const bone = tone('#fff5cc')
    const outline = tone('#08223e')
    p.local(x,y,angle,flip ? -scale : scale,scale * sy,() => {
      if (size > 145 && !shadow) {
        // Subsurface rim bounce behind the body. Keep the key light
        // independent of the species-specific scale and fin pigments.
        const radius = 89 + 4*swing
        const light = bright+'32'
        p.glow(-4,-6,radius,light)
      }
      const fin = tone(p.wash(-46,32,bright,dark,mid,accent))
      function body(d, h = 30) {
        const fill = p.wash(-h,h,
          dark, [0.36,mid], [0.55,bright], [0.74,bone], '#9ab4bf')
        const shape = p.path(d,tone(fill),outline,1.5)
        if (!shadow && size > 60) {
          p.clip(shape, () => stipple(p, species, h, variation))
        }
        return shape
      }

      function eye(ex,ey,r = 5) {
        p.oval(ex,ey,r+1.8,r+1.4,outline)
        p.oval(ex,ey,r,r,tone('#ffda62'))
        p.oval(ex-0.6,ey,r*0.74,r*0.8,outline)
        p.oval(ex-1.8,ey-1.7,r*0.32,r*0.32,bone)
      }
      families[species.family](p, {
        dark:tone(dark), mid:tone(mid), bright:tone(bright),
        accent:tone(accent), bone, outline, fin, body, eye,
        swing, variation, phase, shadow, size, species
      })
    })
  }
}
