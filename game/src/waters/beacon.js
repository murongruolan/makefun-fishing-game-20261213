export function beacon(p, phase, t) {
  const night = phase.id === 3
  const shell = night ? '#74a1c0' : '#ffddb0'
  const roof = night ? '#243155' : '#a44439'
  const shade = '#27304a'
  const warm = '#ffea87'
  p.local(1054,174,0,1,1,() => {
    p.path('M-63 19 L-37 2 L-25 -3 L23 -6 L53 15 L98 26 L-96 26Z',shade)
    p.box(12,-20,34,19,shell)
    p.path('M7 -19 L29 -33 L52 -19Z',roof,shade,1.6)
    p.box(34,-36,5,9,shade)
    p.box(24,-10,6,10,shade)
    p.box(36,-14,5,6,warm)
    p.path('M-16 -1 L-9 -77 L9 -77 L17 -1Z',shell,shade,2)
    p.path('M-13 -30 L-12 -43 L12 -43 L14 -30Z',roof)
    p.path('M-11 -60 L-10 -71 L10 -71 L11 -60Z',roof)
    p.path('M2 -75 L10 -75 L16 -1 L5 -1Z','#3e305389')
    for (let i = 0; i < 3; i++) {
      p.box(-6,-55+i*19,4,7,shade,1)
    }
    p.box(-16,-79,32,5,shade)
    p.box(-10,-96,20,17,shade,1)
    p.box(-7,-94,13,13,warm)
    p.line(0,-108,0,-116,shade,2)
    p.path('M-15 -96 L0 -109 L15 -96Z',roof,shade,1)
    p.line(-16,-85,16,-85,shade,1)
    for (const side of [-16,-12,12,16]) {
      p.line(side,-85,side,-77,shade,1.2)
    }
    p.glow(-3,-88,night ? 51 : 29,'#fff790')
    p.oval(-4,-88,4,4,'#fffee1')
    const flap = Math.sin(t*2.6)*2
    p.local(0,-116,0,1,1,() => {
      const flag = new Path2D()
      flag.moveTo(0,0)
      flag.lineTo(19,3+flap)
      flag.lineTo(0,7)
      flag.closePath()
      p.line(0,0,0,8,shade,1)
      p.path(flag,night ? '#7592b4' : '#dc3f29')
      p.line(0,1,7,2,warm,1)
    })
    if (night) {
      p.local(-4,-88,0.1*Math.sin(t),1,1,() => {
        p.path('M0 0 L-472 -54 L-472 26Z',
          p.sweep(-472,0,0,0,'#ffe89a00','#ffe89a77'))
      })
    }
  })
}
