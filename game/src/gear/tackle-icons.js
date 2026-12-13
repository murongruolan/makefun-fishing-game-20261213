import { cream, gold, mint, navy } from '../ui/letterpress.js'

export function tackleIcon(p,item,x,y,size) {
  const scale = size / 42
  p.local(x,y,0,scale,scale,() => {
    const mark = item.id%4
    const tint = [gold,mint,'#ed744b','#7dbded'][mark]
    if (item.kind === 0) {
      p.path('M-14 15 Q9 -22 20 -14',null,tint,3)
      p.line(-17,19,-8,6,'#b07148',6)
      p.oval(-6,11,5,5,navy,gold,2)
      p.line(19,-13,19,6,cream,1.3)
      p.oval(19,6,2,3,'#ef694d')
    } else if (item.kind === 1) {
      p.oval(-1,0,15,15,tint,cream,2)
      p.oval(-1,0,10,10,navy)
      for (let i = 0; i < 6; i++) {
        const a = i*Math.PI/3
        p.line(-1,0,Math.sin(a)*12,Math.cos(a)*12,tint,2)
      }
      p.line(-1,0,15,11,cream,3)
      p.oval(16,11,4,4,gold)
    } else if (item.kind === 2) {
      const color = item.color
      const h = 5+mark
      p.local(0,-3,-0.42,1,1,() => {
        p.oval(0,0,16,h,color,cream,1.4)
        p.path('M-13 1 Q0 8 14 1',null,cream,2)
        p.oval(-9,-1,2,2,navy)
        p.path('M14 0 L20 -6 L20 6Z',color)
        p.path('M-3 5 Q-4 23 5 10 L2 11',null,cream,2)
        p.path('M14 4 Q14 17 20 10',null,cream,1.5)
      })
    } else {
      if (item.id===20) {
        p.box(-19,-7,38,7,'#aa613c',1,gold)
        for (const side of [-1,1]) {
          const a = side*14
          p.box(a-2,-11,4,24,'#ac7643',1)
          p.line(a-2,-6,a+2,-6,cream,2)
        }
        p.line(-17,9,17,9,mint,2)
        return
      }
      p.path('M-20 1 L21 -4 L11 10 L-13 10Z',tint,cream,2)
      p.path('M-9 -2 L-4 -13 L5 -13 L10 -3Z',mint)
      p.line(-17,15,16,15,mint,2)
      p.line(3,-11,3,-19,cream,2)
    }
  })
}
