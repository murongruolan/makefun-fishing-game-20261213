import test from 'node:test'
import assert from 'node:assert/strict'
import { species } from '../game/src/depth/catalogue-of-56-fish-species.js'
import { waters, phases, strata } from '../game/src/depth/eight-waters-and-four-day-phases.js'
import { gear } from '../game/src/depth/twenty-four-rods-reels-lines-lures.js'
import { population, biteOdds, chooseBite } from '../game/src/rules/spots-tides-and-times-matter.js'
import { rigStats, dragCurve, targetDepth, castRange, sinkStep } from '../game/src/rules/gear-changes-cast-depth-and-drag.js'
import { playFish, readMove, sweetSpot } from '../game/src/rules/read-fish-runs-and-leaps-not-mashing.js'
import { newBook, save, resume } from '../game/src/state/journal.js'
import { voyage, refresh } from '../game/src/state/voyage.js'
import { fieldPlate } from '../game/src/state/field-plates.js'
import { dailyOrders, purchase } from '../game/src/shop/tackle-shop-and-fishmonger-orders.js'
import { landCatch, weigh, dayWorth, heaviest } from '../game/src/ledger/counted-catches-and-day-worth-log.js'
import { advance, closeBook } from '../game/src/state/day-clock.js'
import { hook } from '../game/src/fight/behavior.js'
import { update } from '../game/src/state/simulation.js'
import { press, release } from '../game/src/cast/hand-controls.js'
import { castOff } from '../game/src/cast/trajectory.js'
import { motion, selectRetrieve } from '../game/src/cast/retrieve-cadence.js'
import { takeBait, perfectHookset, nibbleTime } from '../game/src/cast/strike-window.js'
import { lurePoint } from '../game/src/cast/trajectory.js'
import { forecast } from '../game/src/cast/feeding.js'

const silent = { cue(){}, spool(){} }
const dt = 1/60
const voyageFor = book => voyage(book,420,silent,true)
const pro = rigStats(gear,[5,11,18,23])

test('each feeding layer responds fastest to a different retrieve',() => {
  for (const [index,id] of [0,32,55].entries()) {
    const fish = species[id]
    const water = waters[fish.home]
    const phase = phases[fish.peak]
    const row = population(species,water,phase).find(r => r.species===fish)
    const s = {rows:[row],rig:pro,phase}
    const trials = [0,1,2].map(cadence => {
      const cast = {range:38,depth:row.depth,cadence}
      return forecast(s,cast)
    })
    assert.equal(trials[index].total,Math.max(...trials.map(t=>t.total)))
    assert.equal(trials[index].interval,Math.min(...trials.map(t=>t.interval)))
    assert.equal(new Set(trials.map(t=>t.interval)).size,3)
  }
})

test('changing cadence mid-cast changes the drawn path and sampled depth',() => {
  const s = voyageFor(newBook())
  castOff(s,1)
  s.mode = 'soak'
  Object.assign(s.cast,{flight:1,age:0.16,depth:10})
  const paths = [0,1,2].map(index => {
    selectRetrieve(s,index)
    motion(s.cast)
    const [x,y] = lurePoint(s)
    return {x,y,depth:s.cast.offer}
  })
  assert.ok(paths[1].x>paths[0].x+20)
  assert.ok(paths[2].depth<paths[1].depth)
  assert.ok(paths[2].y<paths[1].y)
  assert.equal(s.book.cadence,2)
  takeBait(s,species[0])
  assert.equal(selectRetrieve(s,0),false)
  assert.equal(s.book.cadence,2)
})

test('existing journals resume with steady retrieve without losing their catches',() => {
  const old = newBook()
  landCatch(old,species[0],1.1)
  delete old.cadence
  const migrated = resume({ getItem:()=>JSON.stringify(old) })
  assert.equal(migrated.cadence,0)
  assert.deepEqual(migrated.log,old.log)
  const s = voyageFor(migrated)
  selectRetrieve(s,2)
  assert.equal(resume({getItem:()=>JSON.stringify(s.book)}).cadence,2)
})

function readyToStrike() {
  const s = voyageFor(newBook())
  castOff(s,1)
  takeBait(s,species[3])
  assert.equal(s.mode,'nibble')
  return s
}

test('a half dip is not a strike and late takes escape',() => {
  const early = readyToStrike()
  update(early,nibbleTime-0.01)
  press(early)
  assert.equal(early.mode,'idle')
  assert.match(early.message,/Early/)
  const late = readyToStrike()
  update(late,nibbleTime)
  assert.equal(late.mode,'bite')
  update(late,late.cast.bite+0.01)
  assert.equal(late.mode,'idle')
  assert.equal(late.fight,null)
  assert.equal(late.book.log.length,0)
})

test('the perfect window reduces stamina but never awards a free catch',() => {
  const perfect = readyToStrike()
  const ordinary = readyToStrike()
  for (const [s,t] of [[perfect,0.28],[ordinary,0.7]]) {
    update(s,nibbleTime)
    assert.equal(perfectHookset(s),false)
    update(s,t)
    assert.equal(perfectHookset(s),s===perfect)
    press(s)
    assert.equal(s.mode,'fight')
    assert.equal(s.book.log.length,0)
  }
  assert.equal(perfect.fight.stamina,ordinary.fight.stamina*0.82)
})

test('the atlas previews the current watch; a live noon cast still hooks a reef fish',() => {
  const atlas = fieldPlate('atlas',silent)
  assert.equal(atlas.page,'atlas')
  assert.equal(atlas.focus,atlas.water.id)
  assert.equal(atlas.preview,atlas.phase.id)
  const book = newBook()
  Object.assign(book,{water:4,phase:1,day:2,equipped:[2,8,14,20],slot:2,cadence:1})
  book.owned.push(2,8)
  const s = voyage(book,1375,silent,true)
  s.trim = 2/3
  castOff(s,1)
  for (let i=0;i<540 && s.mode!=='bite';i++) update(s,dt)
  assert.equal(s.mode,'bite')
  for (let i=0;i<19;i++) update(s,dt)
  assert.equal(s.cast.fish.id,32)
  assert.equal(s.rig.lure.name,'Crankbait')
  assert.ok(perfectHookset(s))
  press(s)
  assert.equal(s.fight.fish.id,32)
})

test('an original catalogue with seven local species and one apex per water',() => {
  assert.equal(species.length,56)
  assert.equal(new Set(species.map(f => f.name)).size,56)
  assert.equal(new Set(species.map(f => f.family)).size,8)
  assert.equal(waters.length,8)
  assert.equal(phases.length,4)
  assert.equal(strata.length,4)
  for (const w of waters) {
    const local = species.filter(f => f.home===w.id)
    assert.equal(local.length,7)
    assert.equal(local.filter(f => f.rank===3).length,1)
    assert.ok(local.every(f => f.depth<=w.bottom))
  }
  assert.equal(gear.length,24)
  assert.deepEqual([0,1,2,3].map(id => gear.filter(g => g.kind===id).length),[6,6,8,4])
  for (let day=1; day<=30; day++) {
    const orders = dailyOrders(day)
    assert.equal(orders.length,3)
    assert.equal(new Set(orders.map(o => o.family)).size,3)
    assert.notDeepEqual(orders,dailyOrders(day+1))
  }
})

test('all tides alter feeding weights and apex windows; each species can be hooked',() => {
  for (const water of waters) {
    const tables = phases.map(phase => population(species,water,phase))
    const signatures = tables.map(rows => rows.map(r => [r.species.id,r.weight,r.depth]))
    assert.equal(new Set(signatures.map(x => JSON.stringify(x))).size,4)
    for (const fish of species.filter(f => f.home===water.id)) {
      const phase = phases[fish.peak]
      const row = tables[phase.id].find(r => r.species===fish)
      const cast = {range:42,depth:row.depth,twitch:0}
      assert.ok(biteOdds(row,pro,cast,phase)>0)
      assert.equal(chooseBite([row],pro,cast,phase,0.5),fish)
      if (fish.rank>0) {
        const rest = (fish.peak+2)%4
        const quiet = tables[rest].find(r => r.species===fish)
        assert.equal(biteOdds(quiet,pro,cast,phases[rest]),0)
      }
    }
  }
  const dusk = phases[2]
  const rows = population(species,waters[3],dusk)
  assert.ok(rows.every(r => r.species.home===3))
  const marlin = rows.find(r => r.species.id===27)
  const cast = {range:42,depth:22,twitch:0}
  const base = biteOdds(marlin,pro,cast,dusk)
  assert.equal(biteOdds(marlin,pro,{...cast,depth:1},dusk),0)
  assert.equal(biteOdds(marlin,pro,{...cast,range:4},dusk),0)
  assert.ok(biteOdds(marlin,pro,{...cast,twitch:0.2},dusk)>base)
})

test('rods, boats, lures, line and drag change measurable outcomes',() => {
  const starter = rigStats(gear,[0,6,12,20])
  const long = rigStats(gear,[5,6,12,20])
  assert.equal(castRange(starter,1),18)
  assert.equal(castRange(long,1),52)
  assert.ok(castRange(long,0.4)<52)
  assert.ok(castRange(pro,1)>52)
  assert.equal(targetDepth(starter,50,1),2)
  assert.equal(targetDepth(pro,50,1),48)
  const crank = rigStats(gear,[1,7,14,20])
  assert.equal(targetDepth(crank,50,0),6)
  assert.equal(targetDepth(crank,50,1),15)
  const cast = {trim:1,depth:0,twitch:0}
  for (let n=0;n<240;n++) sinkStep(pro,cast,dt,50)
  assert.equal(cast.depth,48)
  assert.ok(dragCurve(starter,18,0.5).base>dragCurve(pro,18,0.5).base)
  assert.ok(dragCurve(long,8,0.5).surge<dragCurve(starter,8,0.5).surge)
  assert.ok(dragCurve(pro,18,1).speed>dragCurve(pro,18,0.2).speed)
})

test('wrong input breaks the line; the right counter preserves control',() => {
  const curve = dragCurve(pro,18.4,0.5)
  for (const move of ['leap','shake']) {
    const f = hook(species[27],18.4,42,22)
    f.move = move
    let result
    for (let i=0;i<75 && result!=='snap';i++) result = playFish(f,{reel:true},curve,dt)
    assert.equal(result,'snap')
    assert.equal(f.tension,100)
  }
  assert.ok(readMove('left',{d:true}))
  assert.ok(!readMove('right',{d:true}))
  assert.ok(!readMove('dive',{a:true}))
  assert.ok(sweetSpot(45) && sweetSpot(78) && !sweetSpot(79))
  const f = hook(species[27],18.4,42,22)
  f.move = 'glide'
  f.tension = 90
  playFish(f,{reel:true},curve,dt)
  assert.equal(f.range,42)
})

const responses = {
  left:{d:true}, right:{a:true}, dive:{w:true},
  glide:{reel:true}, leap:{slack:true}, shake:{slack:true}
}

for (const water of waters) {
  test('from cast to deck: '+water.name+' apex',() => {
    const book = newBook()
    const fish = species[water.id*7+6]
    book.phase = fish.peak
    book.water = water.id
    book.equipped = [5,11,fish.depth>24 ? 18 : fish.depth>12 ? 15 : 14,23]
    const s = voyageFor(book)
    const row = s.rows.find(r => r.species===fish)
    s.trim = Math.min(1,Math.max(0,(row.depth-s.rig.min)/(s.rig.max-s.rig.min)))
    const seen = new Set()
    for (let attempt=0;attempt<200;attempt++) {
      castOff(s,1)
      for (let n=0;n<600 && s.mode!=='bite';n++) update(s,dt)
      if (s.cast.fish===fish) break
    }
    assert.equal(s.cast.fish,fish)
    press(s)
    release(s)
    const kg = s.fight.kg
    for (let n=0;n<5400 && s.fight;n++) {
      const move = s.fight.move
      seen.add(move)
      s.keys = responses[move]
      update(s,dt)
    }
    assert.ok(seen.has('glide'))
    assert.equal(s.mode,'land')
    assert.equal(book.log.length,0)
    for (let n=0;n<260;n++) update(s,dt)
    assert.equal(book.log.length,1)
    assert.equal(book.log[0].fish,fish.id)
    assert.equal(book.records[fish.id],kg)
    assert.equal(book.bank,180+dayWorth(book))
  })
}

test('orders only pay once; day rolls over without deleting records or bank',() => {
  const book = newBook()
  book.orders = dailyOrders(3)
  const fish = species[21]
  assert.equal(weigh(species[27],0.44),18.4)
  const first = landCatch(book,fish,3)
  const next = landCatch(book,fish,2.8)
  assert.equal(first.paid,105)
  assert.equal(next.paid,68)
  assert.equal(heaviest(book),first)
  assert.equal(dayWorth(book),173)
  assert.equal(purchase(book,gear[5]),false)
  assert.equal(purchase(book,gear[1]),true)
  assert.equal(purchase(book,gear[1]),true)
  assert.equal(book.bank,263)
  const s = voyageFor(book)
  for (let i=0;i<4;i++) advance(s)
  assert.ok(book.complete)
  closeBook(s)
  assert.equal(book.day,2)
  assert.equal(book.bank,263)
  assert.equal(dayWorth(book),0)
  assert.equal(book.history[0].total,173)
  assert.equal(book.records[21],3)
})

test('localStorage contract round-trips the campaign and tolerates corrupt data',() => {
  const memory = new Map()
  const storage = {getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)}
  const s = fieldPlate('log',silent)
  assert.equal(save(s.book,storage),true)
  assert.deepEqual(resume(storage),s.book)
  assert.deepEqual(resume({getItem:()=>'{'}),newBook())
  assert.equal(save(s.book,{setItem(){ throw Error('quota') }}),false)
  refresh(s)
  assert.equal(dayWorth(s.book),2185)
  assert.equal(Object.keys(s.book.records).length,36)
  assert.equal(heaviest(s.book).kg,18.4)
  assert.equal(dayWorth(fieldPlate('fight',silent).book),1420)
})
