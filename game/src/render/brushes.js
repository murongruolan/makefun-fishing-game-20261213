// A path may be inked twice (silhouette then highlight) without rebuilding it.
export function brushes(c) {
  function ink(shape, fill, stroke, width = 1) {
    if (fill) {
      c.fillStyle = fill
      c.fill(shape)
    }
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = width
      c.stroke(shape)
    }
    return shape
  }

  function path(d, fill, stroke, width) {
    return ink(typeof d === 'string' ? new Path2D(d) : d, fill, stroke, width)
  }

  function oval(x,y,rx,ry,fill,stroke,width,angle = 0) {
    const a = new Path2D()
    a.ellipse(x,y,rx,ry,angle,0,Math.PI * 2)
    return ink(a,fill,stroke,width)
  }

  function box(x,y,w,h,fill,r = 0,stroke,width) {
    const a = new Path2D()
    a.roundRect(x,y,w,h,r)
    return ink(a,fill,stroke,width)
  }

  function line(x,y,u,v,stroke,width) {
    const a = new Path2D()
    a.moveTo(x,y)
    a.lineTo(u,v)
    ink(a,null,stroke,width)
  }

  function local(x,y,angle,sx,sy,draw) {
    c.save()
    c.translate(x,y)
    c.rotate(angle)
    c.scale(sx,sy)
    draw()
    c.restore()
  }

  function clip(shape, draw) {
    // A nested clip intersects the previous mask until restore().
    c.save()
    c.clip(shape)
    draw()
    c.restore()
  }
  c.lineJoin = 'round'
  c.lineCap = 'round'
  // A chart or clipped miniature can compose the same primitives without
  // leaking a translation, line cap or crop into the next instrument.
  return {
    c,
    ink,
    path,
    oval,
    box,
    line,
    local,
    clip
  }
}
