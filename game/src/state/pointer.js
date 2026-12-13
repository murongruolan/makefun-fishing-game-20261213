import { activate } from './commands.js'
import { press, release, slack } from '../cast/hand-controls.js'
import { trimLure } from '../gear/rigging.js'

function locate(event,targets) {
  const canvas = event.target
  const rect = canvas.getBoundingClientRect()
  const x = (event.clientX-rect.left)*canvas.width/rect.width
  const y = (event.clientY-rect.top)*canvas.height/rect.height
  const target = targets.find(item =>
    item.canvas === canvas.id &&
    x >= item.x && x < item.x+item.w &&
    y >= item.y && y < item.y+item.h)
  return { x,y,id:target?.id || '' }
}

export function pointer(s,targets) {
  const root = document.querySelector('main')
  let sliding = false
  root.addEventListener('pointermove',e => {
    const hit = locate(e,targets)
    if (sliding && e.target.id==='rail') {
      activate(s,'brake',hit.x)
    }
    s.hover = hit.id
    root.style.cursor = hit.id ? 'pointer' : 'default'
  })
  root.addEventListener('pointerdown', e => {
    const hit = locate(e,targets)
    s.sound.enable(s.book.sound)
    if (e.target.id === 'sea') {
      if (e.button === 0) press(s)
      if (e.button === 2) slack(s,true)
    } else if (e.button === 0) {
      sliding = hit.id === 'brake'
      activate(s,hit.id,hit.x)
    }
  })
  window.addEventListener('pointerup',e => {
    sliding = false
    if (e.button === 0) release(s)
    if (e.button === 2) slack(s,false)
  })
  root.addEventListener('pointercancel',() => {
    sliding = false
    release(s)
    slack(s,false)
  })
  root.addEventListener('contextmenu',e => e.preventDefault())
  root.addEventListener('wheel',e => {
    if (e.target.id !== 'sea') return
    e.preventDefault()
    trimLure(s,Math.sign(e.deltaY)*0.1)
  }, { passive:false })
}
