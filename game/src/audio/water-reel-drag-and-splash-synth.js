// One small band-limited noise buffer supplies sea wash, spray and clicks.
export function createSound() {
  let ctx, bus, surf, noise
  let nextRatchet = 0
  let nextWash = 0
  function enable(on) {
    if (!ctx && on && window.AudioContext) {
      ctx = new AudioContext()
      bus = ctx.createGain()
      bus.connect(ctx.destination)
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
      const data = noise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
      surf = ctx.createBufferSource()
      surf.buffer = noise
      surf.loop = true
      const filter = ctx.createBiquadFilter()
      filter.frequency.value = 530
      const gain = ctx.createGain()
      gain.gain.value = 0.045
      surf.connect(filter).connect(gain).connect(bus)
      surf.start()
    }
    if (!ctx) return
    if (on) ctx.resume()
    bus.gain.setTargetAtTime(on ? 0.45 : 0, ctx.currentTime, 0.02)
  }

  function strike(freq, end, length, amp, delay = 0, spray = false) {
    if (!ctx) return
    const time = ctx.currentTime + delay
    const gain = ctx.createGain()
    const source = spray ? ctx.createBufferSource() : ctx.createOscillator()
    const pitch = spray ? ctx.createBiquadFilter() : source
    if (spray) {
      source.buffer = noise
      source.connect(pitch)
    }
    pitch.frequency.setValueAtTime(freq, time)
    pitch.frequency.exponentialRampToValueAtTime(end, time + length)
    gain.gain.setValueAtTime(0.001, time)
    gain.gain.linearRampToValueAtTime(amp, time + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.001, time + length)
    pitch.connect(gain).connect(bus)
    source.start(time)
    source.stop(time + length)
  }

  function cue(name) {
    if (name === 'splash') strike(3400, 230, 0.77, 0.56, 0, true)
    if (name === 'bite') strike(370, 1200, 0.28, 0.4)
    if (name === 'snap') strike(2700, 140, 0.23, 0.58)
    if (name === 'deck') {
      strike(141, 38, 0.45, 0.84)
      strike(600, 55, 0.28, 0.52, 0, true)
      strike(880, 880, 0.7, 0.27, 0.23)
      strike(1320, 1320, 0.9, 0.14, 0.32)
    }
    if (name === 'tap') strike(660, 440, 0.09, 0.13)
  }

  function spool(reel, tension) {
    if (!ctx) return
    if (nextRatchet < ctx.currentTime && (reel || tension > 80)) {
      strike(1700, 620, 0.04, 0.08)
      nextRatchet = ctx.currentTime + (reel ? 0.083 : 0.05)
    }
    if (ctx.currentTime > nextWash) {
      strike(230, 860, 0.96, 0.09, 0, true)
      nextWash = ctx.currentTime + 3.15
    }
  }
  return { enable, cue, spool }
}
