function ramp(gradient, colors) {
  for (let i = 0; i < colors.length; i++) {
    const color = colors[i]
    if (Array.isArray(color)) gradient.addColorStop(...color)
    else gradient.addColorStop(i / (colors.length - 1), color)
  }
  return gradient
}

export function lighting(c) {
  function wash(top, bottom, ...colors) {
    return ramp(c.createLinearGradient(0,top,0,bottom), colors)
  }

  function sweep(x, y, u, v, ...colors) {
    return ramp(c.createLinearGradient(x,y,u,v), colors)
  }

  function halo(x, y, size, ...colors) {
    return ramp(c.createRadialGradient(x,y,0,x,y,size), colors)
  }

  function glow(x,y,r,color) {
    c.fillStyle = halo(x,y,r,color,color.slice(0,7) + '00')
    c.fillRect(x-r,y-r,r*2,r*2)
  }

  function layer(alpha, draw, blend = 'source-over') {
    c.save()
    c.globalAlpha *= alpha
    c.globalCompositeOperation = blend
    draw()
    c.restore()
  }

  return { wash, sweep, halo, glow, layer }
}

export function noise(n) {
  // Spatial samples never advance the simulation RNG. Looking at another
  // habitat or resizing a viewport cannot alter the next catch.
  const hash = Math.sin(n * 97.127 + 23.9) * 17631.178
  return hash - Math.floor(hash)
}

export function mix(a, b, q) {
  const value = channel => parseInt(channel, 16)
  let out = '#'
  for (let i = 1; i < 7; i += 2) {
    const first = value(a.slice(i,i+2))
    const last = value(b.slice(i,i+2))
    const tone = Math.round(first + q * (last - first))
    out += tone.toString(16).padStart(2,'0')
  }
  return out
}
