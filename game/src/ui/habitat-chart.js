import { strata } from '../depth/eight-waters-and-four-day-phases.js'
import { gold, mint, steel, cream } from './letterpress.js'
import { panel } from './journal-frame.js'
import { feedingBand } from '../rules/spots-tides-and-times-matter.js'

export function habitatChart(p,water,rows,s) {
  panel(p,443,473,798,288)
  p.label('FEEDING WINDOWS',463,499,16,gold)
  const shades = ['#246c77','#155061','#113953','#142a46']
  const visible = rows.slice().sort((a,b) => a.depth-b.depth)
  for (let i = 0; i < strata.length; i++) {
    const [lo,hi,name] = strata[i]
    const x = 692+134*i
    const reachable = water.bottom>lo
    const color = reachable ? cream : '#859ba5'
    p.box(x,486,130,260,reachable ? shades[i] : '#1e3441',5)
    p.label(lo+'–'+hi+'m',x+65,500,15,color,'center')
    p.label(name,x+65,521,12,color,'center',124)
  }
  p.label('Gold = peak  /  grey = resting',463,522,13,steel)
  visible.forEach((row,i) => {
    const y = 551+i*30
    const { species, depth, weight, peak } = row
    const action = 'inspect:'+species.id
    p.hit(action,451,y-14,773,29)
    if (s.hover === action || s.record===species.id) {
      const border = s.record===species.id ? gold : steel
      p.box(455,y-14,768,28,'#eecc660d',4,border,1.1)
    }
    const tint = peak ? gold : weight ? cream : steel
    const band = strata.findIndex(([,max]) => depth <= max)
    if (band < 0) return
    const x = 757+band*134
    const name = species.name.replace(' Striped','')
    p.label(name,463,y,15,tint,'left',159)
    p.label(feedingBand(row),681,y,13,tint,'right',52)
    const shade = !weight ? '#708697' : null
    p.portrait(
      p,species,
      x,y,39,
      0,0,
      false,shade
    )
    if (peak) {
      p.oval(x+37,y,4.5,4.5,gold)
      p.oval(x+37,y,7,7,null,gold)
    }
    if (species.rank === 3) {
      p.oval(452,y,3,3,mint)
    }
  })
}
