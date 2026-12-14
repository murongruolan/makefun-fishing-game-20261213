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
    window.panels = []
    const proto = CanvasRenderingContext2D.prototype
    const boxes = new WeakMap()
    const rect = Path2D.prototype.roundRect
    Path2D.prototype.roundRect = function(x,y,w,h,r) {
      boxes.set(this,{x,y,w,h,r})
      return rect.apply(this,arguments)
    }
    const fill = proto.fill
    proto.fill = function(path) {
      const b = boxes.get(path)
      if (b && this.canvas.id==='sea') {
        const tr = this.getTransform()
        const a = tr.transformPoint({x:b.x,y:b.y})
        const z = tr.transformPoint({x:b.x+b.w,y:b.y+b.h})
        // The rock underpainting repeats on a 62px pitch in seabed.js.
        const rock = !b.r && b.w===128 && b.h===112 && b.y>510 && (b.x+86)%62===0
        const wash = !b.r && b.x===0 && b.w===1280
        if (a.y>=207 && a.x>=36 && z.x-a.x>40 && z.y-a.y>15 && !rock && !wash) {
          window.panels.push(b)
        }
      }
      return fill.apply(this,arguments)
    }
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
    if (shot.query==='?plate=fight') {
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
      assert.deepEqual(await page.evaluate(() => window.panels),[])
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
      ['SUNKEN KELP COVE','1,420g','18.4 kg','LIFT ROD','TENSION 74%','STAMINA 83%','TWITCH'],
      ['Coastal Waters & Tide Clock','8 WATERS','4 DAY PHASES','DAWN','NOON','DUSK','NIGHT',
        'Mirrorbrook Ford','Reedmarsh Bayou','Highland Pine Tarn','Sunken Kelp Cove',
        'Gilded Coral Atoll','Basalt Tideway','Frostglass Fjord','Abyssal Seamount',
        'FEEDING WINDOWS','Sunlit Shallows','Kelp & Timber Reef','Thermocline Current','Abyssal Shelf'],
      ['24 GEAR ITEMS','Storm Mast','42m cast','52m cast','3 FISHMONGER ORDERS','1.5×',
        '2,680g','1,420g','8 WATERS','4 TIDES'],
      ['Weigh-in Log & Almanac','DAY 3 COMPLETE','36 / 56','SPECIES CATALOGUED',
        '2,185g','18.4 kg','340g','SOVEREIGN MARLIN','FISHMONGER RECEIPTS']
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
    } while (quality>=70)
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
  for (const [x,name] of [[690,'GILDED CORAL ATOLL'],[211,'MIRRORBROOK FORD']]) {
    await page.evaluate(() => { ink.length=0 })
    await page.keyboard.press('b')
    await page.waitForFunction(() => ink.some(i=>i.text==='Quick travel'))
    await page.mouse.click(x,727)
    await page.waitForFunction(w => ink.some(i=>i.canvas==='dock' && i.text===w),name)
  }
  assert.equal(await page.evaluate(() =>
    JSON.parse(localStorage.getItem('glasswater:journal:1')).phase),0)
  await page.locator('#rail').click({position:{x:817,y:21}})
  await page.waitForFunction(() => ink.some(i=>i.text==='TWITCH'))
  for (const [key,style] of [['x','TWITCH'],['c','JIG'],['z','STEADY']]) {
    await page.evaluate(() => { ink.length=0 })
    await page.keyboard.press(key)
    await page.waitForFunction(name => ink.some(i => i.text===name),style)
  }
  await page.mouse.click(620,334)
  await page.waitForFunction(() => ink.some(i => i.text.includes('NIBBLE')))
  await page.waitForFunction(() => ink.some(i => i.text==='PERFECT HOOKSET WINDOW'))
  await page.keyboard.press('Space')
  const biteAudit = await page.evaluate(() => ({
    panels:window.panels,
    openWaterText:ink.filter(mark => mark.canvas==='sea' && mark.right>36),
    prompt:ink.some(mark => mark.canvas==='dock' && mark.text.includes('BITE! PRESS [SPACE]'))
  }))
  assert.deepEqual(biteAudit,{panels:[],openWaterText:[],prompt:true})
  await page.waitForFunction(() => ink.some(i => i.text==='PERFECT HOOKSET!'))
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
      const saved = JSON.parse(localStorage.getItem('glasswater:journal:1'))
      if (!saved?.log.length) requestAnimationFrame(respond)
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
