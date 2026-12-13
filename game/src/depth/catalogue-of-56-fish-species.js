// Common name, family, usual depth, strongest watch, adult mass, livery.
// Seven consecutive entries share a home water, in increasing rarity.
const entries = [
  ['Honey Parr',0,2,0,1.2,1],
  ['Ribbon Dace',7,4,1,1.7,2],
  ['Penny Loach',3,8,2,2,3],
  ['Brook Ember',0,3,0,2.8,0],
  ['Millpond Sole',5,11,1,3,4],
  ['Willow Eel',4,9,3,4,2],
  ['Crown Rainbow',0,6,0,6,3],

  ['Cane Shad',7,3,1,2,4],
  ['Mossback Cat',3,9,3,3,2],
  ['Clay Bream',2,5,2,2,1],
  ['Brushfin',0,4,0,3,3],
  ['Rush Eel',4,13,3,5,4],
  ['Delta Skate',5,15,1,7,2],
  ['Cypress Sturgeon',3,12,2,12,0],

  ['Fir Char',0,4,0,2,2],
  ['Cloud Smelt',7,2,1,1.5,4],
  ['Glacier Fry',0,8,2,2,3],
  ['Slate Sole',5,19,1,4,0],
  ['Juniper Tiger',0,11,0,6,1],
  ['Blackpine Cat',3,21,3,7,2],
  ['Summit Salmon',0,15,2,15,0],

  ['Citrine Snapper',2,6,1,3,1],
  ['Silver Bonito',7,10,0,4,0],
  ['Garden Moray',4,29,3,6,2],
  ['Firetail Angel',2,14,2,4,3],
  ['Copper Trevally',7,18,1,9,1],
  ['Starry Halibut',5,39,3,12,4],
  ['Sovereign Striped Marlin',1,23,2,20,0],

  ['Lime Tang',2,3,0,2,2],
  ['Orchid Wrasse',2,9,1,3,3],
  ['Azure Dart',7,5,2,3,4],
  ['Velvet Ray',5,19,3,6,0],
  ['Emperor Angel',2,12,1,5,1],
  ['Pearl Needle',1,17,0,11,2],
  ['Cathedral Sailfin',1,26,1,22,3],

  ['Ash Jack',7,5,1,3,2],
  ['Obsidian Trout',0,7,0,4,4],
  ['Tide Whisker',3,15,2,5,0],
  ['Basalt Fluke',5,23,3,7,1],
  ['Iron Skipjack',7,17,1,10,0],
  ['Cinder Sword',1,28,2,15,3],
  ['Forge Bluefin',7,31,0,25,4],

  ['Snowcap Char',0,4,0,3,4],
  ['Frost Haddock',7,10,1,6,0],
  ['Ice Sole',5,26,2,7,2],
  ['Glass Lamp',6,32,3,8,4],
  ['Sleet Sturgeon',3,23,0,11,3],
  ['Aurora Ribbon',4,37,3,16,1],
  ['Winter Halibut',5,43,1,29,0],

  ['Star Mackerel',7,6,0,4,0],
  ['Ruby Lantern',6,26,3,5,3],
  ['Midnight Oar',4,34,2,7,4],
  ['Ghost Sail',1,18,1,9,0],
  ['Opal Viper',6,39,3,11,1],
  ['Comet Eel',4,43,0,16,3],
  ['Abyssal Oracle',6,47,3,32,2]
]

export const species = entries.map(([name,family,depth,peak,mass,tint], id) => ({
  id, name, family, depth, peak, mass, tint,
  home: Math.floor(id / 7),
  rank: [0,0,0,1,1,2,3][id % 7]
}))

export const ranks = ['Common','Uncommon','Rare','Trophy']
