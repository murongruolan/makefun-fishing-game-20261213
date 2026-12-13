import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createHash } from 'node:crypto'

const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')
const shots = JSON.parse(readFileSync('shots.json','utf8'))
const origin = 'http://127.0.0.1:18146'
const server = spawn(process.execPath,['serve.ts','--port','18146'],{
  windowsHide:true, stdio:['ignore','pipe','inherit']
})
let browser
try {
  await once(server.stdout,'data')
  browser = await chromium.launch({
    executablePath:process.env.CHROME_BIN,
    args:['--disable-background-networking','--disable-gpu']
  })
  const page = await browser.newPage({viewport:{width:1280,height:800}})
  const errors = []
  page.on('console',msg => {
    if (msg.type()==='error') errors.push(msg.text())
  })
  page.on('pageerror',e => errors.push(e.stack))
  page.on('requestfailed',r => errors.push(r.url()))
  page.on('response',r => {
    if (r.status()>=400) errors.push(r.status()+' '+r.url())
  })
  await page.route('**/*',route => {
    if (new URL(route.request().url()).origin===origin) return route.continue()
    errors.push('External '+route.request().url())
    return route.abort()
  })
  await page.addInitScript(() => {
    window.ink = []
    const proto = CanvasRenderingContext2D.prototype
    const native = proto.fillText
    proto.fillText = function(text,x,y,w) {
      const m = this.measureText(text)
      const scale = Math.min(1,(w ?? Infinity)/m.width)
      const tr = this.getTransform()
      const r = this.canvas.getBoundingClientRect()
      const corners = []
      for (const u of [-m.actualBoundingBoxLeft,m.actualBoundingBoxRight]) {
        for (const v of [-m.actualBoundingBoxAscent,m.actualBoundingBoxDescent]) {
          corners.push(tr.transformPoint({x:x+u*scale,y:y+v}))
        }
      }
      const xs = corners.map(pt => pt.x+r.x)
      const ys = corners.map(pt => pt.y+r.y)
      window.ink.push({
        canvas:this.canvas.id,text:String(text),
        x:Math.min(...xs), y:Math.min(...ys),
        right:Math.max(...xs), bottom:Math.max(...ys)
      })
      return native.apply(this,arguments)
    }
  })
  const audit = async shot => {
    await page.goto(origin+'/'+shot.query)
    assert.deepEqual(errors,[])
    assert.equal(await page.locator('select,input,textarea').count(),0)
    const labels = await page.evaluate(() => window.ink)
    assert.ok(labels.length>20)
    if (shot.name.startsWith('1-')) {
      const hud = await page.evaluate(() => {
        const world = document.getElementById('sea').getBoundingClientRect()
        const canvas = document.getElementById('sea')
        return Array.from(document.querySelectorAll('body *'))
          .filter(el => el!==canvas && !el.contains(canvas))
          .filter(el => {
            const b = el.getBoundingClientRect()
            return b.width>0 && b.height>0 && b.bottom>world.top && b.top<world.bottom
          }).map(el => el.id)
      })
      assert.deepEqual(hud,[])
      for (const mark of labels) {
        assert.ok(mark.bottom<=66 || mark.y>=734 ||
          (mark.canvas==='sea' && mark.right<=36 && /^(m|\d+)$/.test(mark.text)),
          'Open water HUD: '+JSON.stringify(mark))
      }
    }
    const collisions = []
    labels.forEach((a,i) => {
      if (a.x<0 || a.right>1280 || a.y<0 || a.bottom>800) collisions.push(a)
      for (const b of labels.slice(i+1)) {
        if (a.x<b.right && b.x<a.right && a.y<b.bottom && b.y<a.bottom) {
          collisions.push([a.text,b.text])
        }
      }
    })
    assert.deepEqual(collisions,[],shot.name+' '+JSON.stringify(collisions))
    const text = labels.map(mark => mark.text).join(' ')
    const evidence = [
      ['SUNKEN KELP COVE','1,420g','18.4 kg','LIFT ROD','74%'],
      ['8 WATERS','DAWN','NOON','DUSK','NIGHT','Thermocline Current'],
      ['24 GEAR ITEMS','1.5×','2,680g','1,420g','52m'],
      ['DAY 3 COMPLETE','36 / 56','2,185g','18.4 kg','340g']
    ]
    for (const term of evidence[Number(shot.name[0])-1]) {
      assert.ok(text.includes(term),term)
    }
    return labels.length
  }
  for (const shot of shots) {
    const labels = await audit(shot)
    let quality = 94
    let first
    do {
      first = await page.screenshot({type:'jpeg',quality})
      if (first.length<=230000) break
      quality -= 2
    } while (quality>=76)
    assert.ok(first.length<=230000)
    await audit(shot)
    const second = await page.screenshot({
      type:'jpeg',quality,path:'screenshots/'+shot.name
    })
    assert.ok(first.equals(second))
    console.log(shot.name,labels,'labels',quality,second.length,
      createHash('sha256').update(second).digest('hex'))
  }
  await page.goto(origin)
  await page.waitForFunction(() => ink.some(i => i.text.includes('CLICK TO CAST')))
  for (const key of ['m','Escape','b','Escape','l','Escape']) {
    await page.keyboard.press(key)
    await page.waitForTimeout(80)
  }
  await page.mouse.click(620,334)
  await page.waitForFunction(() => ink.some(i => i.text.includes('STRIKE NOW')))
  await page.keyboard.press('r')
  await page.waitForFunction(() => ink.some(i => i.text.includes('HOOKED:')))
  // Use only what a player can see on the dock to choose the next key.
  await page.evaluate(() => {
    const keyMap = {
      'DARTING LEFT':'d',
      'DARTING RIGHT':'a',
      'SURGING DEEP':'w',
      'AERIAL LEAP':' ',
      'HEAD-SHAKE':' ',
      'TIRED GLIDE':'r'
    }
    let held
    function respond() {
      const prompt = ink.slice(-90).reverse().find(mark =>
        mark.canvas==='dock' && mark.text.includes('→'))
      const move = Object.keys(keyMap).find(key => prompt?.text.startsWith(key))
      const next = keyMap[move]
      if (held!==next) {
        if (held) window.dispatchEvent(new KeyboardEvent('keyup',{key:held}))
        if (next) window.dispatchEvent(new KeyboardEvent('keydown',{key:next}))
        held = next
      }
      if (!localStorage.getItem('glasswater:journal:1')) requestAnimationFrame(respond)
    }
    respond()
  })
  await page.waitForFunction(() =>
    JSON.parse(localStorage.getItem('glasswater:journal:1'))?.log.length===1,
    undefined,{timeout:60000})
  const before = await page.evaluate(() => localStorage.getItem('glasswater:journal:1'))
  assert.ok(JSON.parse(before).bank>180)
  await page.reload()
  await page.waitForFunction(() => ink.some(i => i.text==='CATCHES'))
  assert.equal(await page.evaluate(() => localStorage.getItem('glasswater:journal:1')),before)
  await page.keyboard.press('l')
  await page.waitForFunction(() => ink.some(i => i.text==='1 / 56'))
  console.log('Live cast, dock-guided fight, counted catch and reload passed.')
  assert.deepEqual(errors,[])
  console.log('No console/page errors, failed or external requests, form widgets, HUD or text collisions.')
} finally {
  await browser?.close()
  server.kill()
}
