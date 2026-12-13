import { salmonid } from './salmonids.js'
import { billfish } from './billfish.js'
import { reef } from './reef.js'
import { barbels } from './barbels.js'
import { ribbon } from './ribbons.js'
import { flatfish } from './flatfish.js'
import { lantern } from './lanterns.js'
import { pelagic } from './pelagics.js'
import { scales } from './scales.js'

export function illustrator(makePortrait) {
  const families = [
    salmonid,
    billfish,
    reef,
    barbels,
    ribbon,
    flatfish,
    lantern,
    pelagic
  ]
  return makePortrait(families,scales)
}

export function fieldMark(fish) {
  if (fish.name.includes('Sturgeon')) {
    return 'Two rows of raised bone scutes and a long snout'
  }
  if (fish.name.includes('Angel')) {
    return 'Long trailing ventrals below a barred flank'
  }
  if (fish.name.includes('Oar')) {
    return 'Three bright dorsal streamers above the head'
  }
  if (fish.name.includes('Sail')) {
    return 'An exaggerated sail rising behind the bill'
  }
  switch (fish.family) {
    case 0:
      return 'Adipose fin and paired rows of crimson spots'
    case 1:
      return 'Tapered bill and a deeply forked crescent tail'
    case 2:
      return 'Bold vertical bars on a tall, thin flank'
    case 3:
      return 'Trailing barbels below the jaw'
    case 4:
      return 'Long ribbon fin, moving in travelling waves'
    case 5:
      return 'Both eyes high on the same side'
    case 6:
      return 'A luminous lure on an arched filament'
    case 7:
      return 'Rows of small finlets ahead of the tail'
  }
}
