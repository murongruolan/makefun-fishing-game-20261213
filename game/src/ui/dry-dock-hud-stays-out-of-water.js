// The dock has its own 66px drawing buffer. No panel can bleed into the sea.
export function dryDock(p,s,widgets) {
  const { timber, compass, seam, gold, worth, weather, tactics } = widgets
  const { book, phase, water } = s
  const amber = '#ffd278'
  const cream = '#fff5d8'
  const foam = '#70f3cf'
  timber(p)
  compass(p,30,33,50)
  p.label(water.name.toUpperCase(),59,16,16,cream,'left',196)
  p.label('DAY '+book.day+'  ·  '+phase.name.toUpperCase(),
    59,35,13,amber,'left',196)
  p.label(weather+'  /  '+phase.tide.toUpperCase(),
    59,51,12,'#b3dadd','left',196)
  seam(p,264)
  const counters = [
    ['CATCHES', book.log.length, 314, 79, cream],
    ["DAY'S WORTH", gold(worth(book)), 409, 110, amber],
    ['BANK', gold(book.bank), 516, 88, foam]
  ]
  for (const [title,value,x,width,color] of counters) {
    p.label(title,x,18,13,'#b3dadd','center',width)
    p.label(value,x,43,26,color,'center',width)
  }
  seam(p,571)
  tactics(p,s,786,394)
  if (s.mode === 'fight') {
    const load = Math.min(1,s.fight.tension/100)
    const tint = load > 0.78 ? '#ff6246' : load >= 0.45 ? amber : foam
    const base = 588
    const span = 393
    p.line(base,62,base+span,62,'#0b1a2a',2)
    p.line(base,62,base+span*load,62,tint,2)
    for (const limit of [0.45,0.78]) {
      const x = base+span*limit
      p.line(x,60,x,64,cream,1.6)
    }
  }
  seam(p,999)
  const nav = [
    ['atlas','Waters [M]',1009,6,85],
    ['shop','Tackle shop [B]',1099,6,99],
    ['sound',book.sound ? 'Sound on' : 'Muted',1203,6,70],
    ['log','Day log [L]',1009,35,103],
    ['next',phase.id === 3 ? 'End day [N]' : 'Next phase [N]',1117,35,156]
  ]
  for (const [id,title,x,y,width] of nav) {
    const hover = p.hover === id
    const active = s.mode === 'idle' || id === 'sound'
    const frame = hover ? amber : '#78634d'
    const fill = hover ? '#71482b' : '#192e37'
    p.box(x,y,width,24,fill,4,frame)
    p.label(title,x+width/2,y+13,13,active ? cream : '#cad5ca',
      'center',width-7)
    p.hit(id,x,y,width,24)
  }
}
