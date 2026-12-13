export const waters = [
  ['Mirrorbrook Ford', 12, 'Chalk', 'Alder', '#62bc96', '#104856', '#f2c78a'],
  ['Reedmarsh Bayou', 18, 'Peat', 'Reeds', '#95ba63', '#20333b', '#ffc070'],
  ['Highland Pine Tarn', 25, 'Slate', 'Pines', '#52bfce', '#16385a', '#bbdafa'],
  ['Sunken Kelp Cove', 50, 'Granite', 'Kelp', '#18cabb', '#051935', '#ff976b'],
  ['Gilded Coral Atoll', 34, 'Sand', 'Coral', '#35e4d8', '#14428d', '#fee789'],
  ['Basalt Tideway', 40, 'Basalt', 'Spurs', '#42a5ae', '#231e46', '#ff7661'],
  ['Frostglass Fjord', 46, 'Ice', 'Glacier', '#75dfec', '#142958', '#d5c9ff'],
  ['Abyssal Seamount', 50, 'Shale', 'Stacks', '#4582c5', '#090f2f', '#bc99e9']
].map(([name,bottom,bed,cover,sea,deep,haze], id) => ({
  id, name, bottom, bed, cover, sea, deep, haze,
  wind: [0.7,0.4,1.2,1,0.6,1.6,0.9,1.45][id],
  relief: [0.5,0.25,1.4,1,0.75,1.15,1.65,0.9][id]
}))

export const phases = [
  {
    name:'Dawn Mist', short:'Dawn', time:'05:40',
    tide:'Ebb tide', rise:3, flow:1.15,
    sky:['#688acf','#ffa4a1','#ffe5ab'],
    sun:'#fff6d3', hue:'#eb9291', light:0.82
  },
  {
    name:'High Sun', short:'Noon', time:'12:10',
    tide:'Low tide', rise:0, flow:0.85,
    sky:['#0579cd','#50cff6','#fffae3'],
    sun:'#ffffed', hue:'#9ae3dd', light:1
  },
  {
    name:'Golden Dusk', short:'Dusk', time:'18:25',
    tide:'Flood tide', rise:1, flow:1.4,
    sky:['#734779','#ff7860','#ffda83'],
    sun:'#ffffd0', hue:'#ff8553', light:0.96
  },
  {
    name:'Moonlit Tide', short:'Night', time:'23:50',
    tide:'High tide', rise:-2, flow:1.05,
    sky:['#100f38','#274280','#7caac9'],
    sun:'#dafdff', hue:'#7684e9', light:0.46
  }
].map((value, id) => ({ ...value, id }))

export const strata = [
  [0,6,'Sunlit Shallows'],
  [6,16,'Kelp & Timber Reef'],
  [16,30,'Thermocline Current'],
  [30,50,'Abyssal Shelf']
]

export function conditions(day, water, phase) {
  const cycle = day * 3 + water.id + phase.id + 4
  return ['Clear','Sea mist','Breeze','Fair','Haze'][cycle % 5]
}

export function weatherStrength(day, water, phase) {
  const weather = conditions(day,water,phase)
  switch (weather) {
    case 'Breeze':
      return { mist:0, wind:1.7 }
    case 'Sea mist':
      return { mist:0.32, wind:0.6 }
    case 'Haze':
      return { mist:0.1, wind:0.92 }
    default:
      return { mist:0, wind:1 }
  }
}
