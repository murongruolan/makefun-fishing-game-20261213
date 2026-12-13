export function angler(p, s, dip) {
  const coat = '#d96328'
  const ink = '#181b32'
  const sun = '#ffc269'
  const skin = '#ee9862'
  const reach = s.mode === 'fight'
  const sway = Math.sin(s.time*2.1)
  p.local(170,163+dip,0,1,1,() => {
    p.path('M-25 -48 L7 -47 L30 -6 L45 -3 L46 1 L17 1 L-6 -25 L-26 -6 L-17 0 L-46 0Z',ink)
    p.path('M8 -44 L30 -8 L22 -12 L2 -41Z','#44516a')
    p.path('M-31 -12 L-12 -40 L-22 -14Z','#65707a')
    p.local(0,-42,reach ? -0.17 : sway*0.022,1,1,() => {
      p.path('M-14 -46 L5 -50 L15 -17 L9 3 L-34 1 L-23 -31Z',coat,ink,3)
      p.path('M-19 -36 L-12 -32 L-19 -6 L6 -10 L12 1 L-29 0Z','#92362c')
      p.path('M-23 -35 Q-40 -34 -39 -10 L-24 -7 L-16 -27Z','#334052',ink,2)
      p.path('M-19 -50 L-12 -71 L8 -65 L11 -53 L5 -43 L-8 -37Z',skin,ink,2)
      p.path('M-19 -60 L0 -61 L-3 -55 L4 -45 L-10 -39Z',ink)
      p.path('M-29 -61 L-19 -67 L-16 -78 Q-8 -83 5 -79 L11 -68 L22 -64Z',sun,ink,2)
      p.line(-18,-69,9,-68,'#9b3924',5)
      p.path('M-15 -40 Q-29 -56 -57 -42 Q-70 -37 -81 -43 Q-58 -28 -48 -36 L-16 -32Z','#d83926')
      p.line(-14,-42,5,-44,'#ff5231',6)
      p.oval(4,-57,1.7,1.7,ink)
    })
    // A leather sling holds a small brass creel buckle against the coat.
    p.local(-15,-65,-0.21,1,1,() => {
      p.line(-8,-14,9,21,'#51312e',4)
      p.box(-5,-3,8,8,'#563734',1,sun,1.4)
      p.line(-4,0,0,0,sun,1)
    })
    p.path('M-5 -80 L11 -59 L40 -72 L45 -59 L9 -43 L-12 -68Z',
      coat,ink,2.5)
    p.path('M0 -77 L11 -61 L37 -71',null,sun,3)
    p.oval(44,-67,7,7,skin,ink,2)
    if (reach) {
      const angle = Math.sin(s.time*6)*0.21
      p.local(40,-67,angle,1,1,() => {
        p.box(-9,-4,8,11,'#3b3540',2,ink)
        p.line(-7,-4,-7,5,sun,1)
      })
    }
  })
}

export function lamp(p,night) {
  p.box(77,135,17,27,'#252334',4)
  p.box(80,140,11,16,'#ffd359',2)
  p.oval(85,135,5,7,null,'#282033',3)
  p.glow(85,147,night ? 65 : 29,'#ffbd44')
  p.oval(85,149,3,6,'#fffbbe')
}
