import { fly } from '../cast/trajectory.js'
import { soak } from '../cast/feeding.js'
import { strikeWindow } from '../cast/strike-window.js'
import { fightStep, weighIn } from '../fight/resolve.js'

export function update(s,dt) {
  s.notice = Math.max(0,s.notice-dt)
  if (s.page) return
  s.time += dt
  switch (s.mode) {
    case 'aim':
      s.charge += dt
      break
    case 'flight':
      fly(s,dt)
      break
    case 'soak':
      soak(s,dt)
      break
    case 'nibble':
    case 'bite':
      strikeWindow(s,dt)
      break
    case 'fight':
      fightStep(s,dt)
      break
    case 'land':
      weighIn(s,dt)
      break
  }
}

export function animate(s,render) {
  let last
  let debt = 0
  const tick = 1/60
  let paperState = ''
  // The field guides are still prints. Redraw on selection, purchase or
  // clock change rather than rasterising 56 portraits every display tick.
  function changed() {
    const signature = JSON.stringify([
      s.page,s.book,s.focus,s.preview,s.offset,s.item,s.record,s.hover,
      s.history,s.notice>0,s.message
    ])
    const dirty = signature !== paperState
    paperState = signature
    return dirty
  }
  function frame(now) {
    if (!document.hidden && last !== undefined) {
      debt += Math.min(0.1,(now-last)/1000)
      while (debt >= tick) {
        update(s,tick)
        debt -= tick
      }
    }
    last = now
    if (!s.page) {
      paperState = ''
      render(s)
    } else if (changed()) render(s)
    requestAnimationFrame(frame)
  }
  document.addEventListener('visibilitychange',() => {
    last = undefined
    debt = 0
  })
  requestAnimationFrame(frame)
}
