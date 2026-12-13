import { activate } from './commands.js'
import { press, release, slack, relax } from '../cast/hand-controls.js'
import { trimLure, setBrake } from '../gear/rigging.js'
import { previewWater, previewTime } from '../ui/atlas.js'
import { browse } from '../shop/display-case.js'
import { scrollLog } from '../ledger/logbook.js'
import { retrieves } from '../cast/retrieve-cadence.js'

const shortcuts = {
  m:'atlas', b:'shop', l:'log', n:'next', s:'sound', escape:'close'
}

function navigate(s,key) {
  const left = key === 'arrowleft'
  const up = key === 'arrowup'
  const dir = left || up ? -1 : 1
  if (key === 'enter') {
    const entry = { atlas:'travel', shop:'buy', log:'close' }
    activate(s,entry[s.page])
  } else if (key.startsWith('arrow')) {
    if (s.page === 'atlas') {
      if (left || key === 'arrowright') previewWater(s,dir)
      else previewTime(s,dir)
    }
    if (s.page === 'shop') browse(s,dir)
    if (s.page === 'log') scrollLog(s,dir*12)
  }
}

export function keyboard(s) {
  window.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const key = e.key.toLowerCase()
    if (key === ' ' || key.startsWith('arrow')) e.preventDefault()
    if (e.repeat && !['q','e','arrowup','arrowdown'].includes(key)) return
    s.sound.enable(s.book.sound)
    if (shortcuts[key]) return activate(s,shortcuts[key])
    if (/^[1-4]$/.test(key) && (!s.page || s.page==='shop')) {
      return activate(s,'lure:'+(Number(key)-1))
    }
    if (s.page) return navigate(s,key)
    const cadence = retrieves.findIndex(r => r.key===key)
    if (cadence>=0) return activate(s,'cadence:'+cadence)
    if (key === 'r') press(s)
    if (key === ' ') {
      if (s.mode==='fight') slack(s,true)
      else if (s.cast) press(s)
    }
    if (key === 'q') setBrake(s,s.book.drag-0.05)
    if (key === 'e') setBrake(s,s.book.drag+0.05)
    if (key === 'arrowup') trimLure(s,-0.1)
    if (key === 'arrowdown') trimLure(s,0.1)
    if (['w','a','d'].includes(key)) s.keys[key] = true
  })
  window.addEventListener('keyup', e => {
    const key = e.key.toLowerCase()
    if (key === 'r') release(s)
    if (key === ' ') slack(s,false)
    if (['w','a','d'].includes(key)) s.keys[key] = false
  })
  window.addEventListener('blur',() => relax(s))
}
