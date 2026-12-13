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
  const watch = phase.id===1 ? 'HIGH SUN  ·  NOON' : phase.name.toUpperCase()
  p.label('DAY '+book.day+'  ·  '+watch,
    59,35,13,amber,'left',196)
  p.label(weather.toUpperCase()+'  /  '+phase.tide.toUpperCase(),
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
  tactics(p,s,833,503)
  seam(p,1094)
  const nav = [
    ['atlas','Waters [M]',1103,6,84],
    ['shop','Shop [B]',1191,6,81],
    ['log','Log [L]',1103,35,51],
    ['next',phase.id === 3 ? 'End [N]' : 'Next [N]',1158,35,62],
    ['sound',book.sound ? '♪ [S]' : 'Off [S]',1224,35,48]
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

export function fightMeters(p,f) {
  const tension = Math.round(f.tension)
  const stamina = Math.round(100*f.stamina/f.capacity)
  const meter = (x,name,n,color,fill=color) => {
    p.label(name+' '+n+'%',x,54,14,color,'left',113)
    p.box(x+116,49,119,10,'#071420',4,'#63838a')
    if (n>0) p.box(x+116,49,119*n/100,10,fill,4)
  }
  const safe = '#64efbd'
  const color = tension>78 ? '#ff6452' : tension>=45 ? '#ffca46' : safe
  const bands = p.sweep(704,49,823,49,
    safe,[0.45,safe],[0.45,'#ffca46'],[0.78,'#ffca46'],[0.78,'#ff5445'],'#ff5445')
  meter(588,'TENSION',tension,color,bands)
  meter(844,'STAMINA',stamina,safe)
  if (tension<=78) p.box(797,49,26,10,'#b33d4977',3)
  for (const mark of [0.45,0.78]) {
    const x = 704+119*mark
    p.line(x,47,x,61,'#fff8dc',1.6)
  }
}
