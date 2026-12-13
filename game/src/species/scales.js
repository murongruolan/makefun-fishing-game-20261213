// Offset the rows as the flank narrows, leaving a clean specular band.
export function scales(p, species, height, variation) {
  const span = 5 + variation * 3
  const rows = Math.ceil(height / span)
  const light = '#f6ffeb44'
  const dark = '#082f4933'
  for (let j = -rows; j <= rows; j++) {
    const y = j * span * 0.75
    const shift = (j % 2) * span * 0.5
    const stripe = new Path2D()
    for (let x = -46 + shift; x < 76; x += span) {
      const lift = Math.sin((x + species.id) / 37) * 1.6
      stripe.moveTo(x,y + lift)
      stripe.quadraticCurveTo(
        x + span * 0.7,
        y + span / 2 + lift,
        x,
        y + span * 0.83 + lift
      )
    }
    p.path(stripe,null,j < 0 ? dark : light,0.55)
  }
  p.path('M-71 -9 Q-30 -20 56 -5 Q-21 -16 -71 -9','#fffacc55')
}

export function finRays(p, color, base, end, tip, n) {
  const rays = new Path2D()
  for (let i = 1; i < n; i++) {
    const q = i / n
    const x = base[0] + (end[0] - base[0]) * q
    const y = base[1] + (end[1] - base[1]) * q
    rays.moveTo(x,y)
    rays.lineTo(
      tip[0] + (end[0] - tip[0]) * q,
      tip[1] + (end[1] - tip[1]) * q
    )
  }
  p.path(rays,null,color,0.82)
}

export function gills(p, tone, x, h) {
  p.local(x,0,0,1,h / 24,() => {
    p.path('M-3 -16 Q13 1 -4 19',null,tone,2)
    p.path('M-8 -15 Q4 1 -8 14',null,tone,0.8)
  })
}

export function finSpots(p,tone,positions) {
  // Place spots in the moving fin's local frame.
  for (const [x,y,r] of positions) {
    p.oval(x,y,r,r*0.85,tone)
  }
}
