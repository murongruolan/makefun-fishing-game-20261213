export const cream = '#fff2d0'
export const gold = '#ffca68'
export const mint = '#70efcb'
export const steel = '#9ec6c7'
export const navy = '#102738'
export const paper = '#f7eccb'
export const scarlet = '#ff7964'

export function letterpress(c,targets) {
  function label(text,x,y,size,color,align='left',max=1280,face='bold') {
    const serif = face === 'title'
    // Use only installed system faces, including in still captures.
    const family = serif ? 'Georgia, serif' : 'Arial, sans-serif'
    const weight = face === 'normal' ? 400 : 700
    c.font = weight+' '+size+'px '+family
    c.textAlign = align
    c.textBaseline = 'middle'
    c.fillStyle = color
    c.fillText(String(text), x, y, max)
  }

  function hit(id,x,y,w,h) {
    targets.push({
      id,
      x,
      y,
      w,
      h,
      canvas:c.canvas.id
    })
  }

  function button(p,id,text,x,y,w,h,active=false,size=14) {
    const hot = p.hover === id
    const fill = active ? gold : hot ? '#2e5861' : '#193846'
    const frame = active || hot ? '#fff1b6' : '#517079'
    p.box(x,y,w,h,fill,5,frame,1)
    label(text,x+w/2,y+h/2+1,size,active ? navy : cream,'center',w-10)
    hit(id,x,y,w,h)
  }

  return {
    label,
    hit,
    button
  }
}

export function valuePair(p,x,y,width,title,value,tone=gold) {
  const center = x+width/2
  p.label(title,center,y,12,steel,'center',width-7)
  p.label(value,center,y+25,23,tone,'center',width-6)
}

export function heading(p,text,x,y,width) {
  p.label(text,x,y,16,gold,'left',width)
  p.line(x,y+17,x+width,y+17,'#52747b')
}
