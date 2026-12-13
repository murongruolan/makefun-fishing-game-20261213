import { plunge, floatDip, preBite } from '../feel/bite-ripple-reads-in-the-frame.js'
import { forecast } from '../cast/feeding.js'
import { rod, thread } from '../feel/curved-line-tension-and-rod-bend.js'
import { fishPose } from '../fight/choreography.js'
import { wake } from '../fight/surge-wake.js'
import { lurePoint } from '../cast/trajectory.js'
import { pursuit, perfectHookset } from '../cast/strike-window.js'
import { hooksetFlash, burstSpray, lungeTrail } from '../feel/hookset-flash.js'

export function fishingLine(p,s,dip) {
  const tip = rod(p,s,dip)
  const t = s.time
  const f = s.fight
  if (f) {
    const pose = fishPose(f,s.water)
    const { x,y,cx,cy,size,angle } = pose
    wake(p,pose,f,t)
    const cross = thread(p,s,tip,[x,y])
    plunge(p,cross,t,f.move === 'glide' ? 0.42 : 1.28)
    if (f.move!=='glide') burstSpray(p,cross,t)
    if (f.move === 'leap') plunge(p,cx,t,1.24)
    p.portrait(p,f.fish,cx,cy,size,angle,t*pose.speed)
    p.path('M'+x+' '+y+'q-4 17 9 12l3 -7',null,'#fff0af',3)
  } else if (s.cast) {
    const [x,y] = lurePoint(s)
    const bite = s.mode === 'bite'
    const half = s.mode === 'nibble'
    if (s.mode === 'flight') {
      thread(p,s,tip,[x,y])
    } else {
      thread(p,s,tip,[x,206])
      p.line(x,206,x,y,'#fffee3',2)
      if (half) {
        preBite(p,x,t,0.92,1)
      } else if (!bite) {
        const { interval, target } = forecast(s,s.cast)
        if (target) preBite(p,x,t,s.cast.wait,interval)
      }
      if (s.cast.age<0.85 || bite) plunge(p,x,t,bite ? 1.34 : 0.66)
      floatDip(p,x,t,bite,half)
    }
    if (half || bite) {
      const a = pursuit(s)
      lungeTrail(p,x+a.offset,y+a.drop,a,t)
      p.portrait(p,s.cast.fish,x+a.offset,y+a.drop,a.size,a.angle,t*3,a.fromLeft)
    }
    p.oval(x,y,13,6,s.rig.lure.color,'#fff9cf',2)
    p.oval(x-6,y-1,2,2,'#1a3043')
    p.path('M'+x+' '+y+'q0 15 7 4',null,'#fffad8',1.8)
    if (bite) {
      burstSpray(p,x,t)
      hooksetFlash(p,x,s.cast.timer,perfectHookset(s))
    }
  } else {
    const [x,y] = tip
    const end = y+53+Math.sin(t*2)*6
    thread(p,s,tip,[x+6,end])
    p.oval(x+6,end,6,4,s.rig.lure.color,'#fff6d3',1)
  }
}
