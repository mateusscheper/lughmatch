import { ref } from 'vue';

const lughsData = [
  {
    id: '001', name: 'Choriblob', image: '001_choriblob.png', elements: [
      { name: 'Water' }, { name: 'Earth' }
    ], weak: ['electric', 'ice', 'wood'], weakPct: 175, veryWeak: ['plant'], veryWeakPct: 200, resistant: ['fire', 'steel', 'poison'], resistantPct: 75, veryResistant: ['rock', 'electric'], veryResistantPct: 25, skills: [
      { name: 'Water Boiling', element: 'water' },
      { name: 'Terra Flow', element: 'earth' },
      { name: 'Earth Explosion', element: 'earth' },
      { name: 'Rain Dance', element: 'water' },
    ]
  },
  {
    id: '002', name: 'Chorivara', image: '002_chorivara.png', elements: [
      { name: 'Water' }, { name: 'Earth' }
    ], weak: ['electric', 'ice', 'wood'], weakPct: 175, veryWeak: ['plant'], veryWeakPct: 200, resistant: ['fire', 'steel', 'poison'], resistantPct: 75, veryResistant: ['rock', 'electric'], veryResistantPct: 25, skills: [
      { name: 'Water Boiling', element: 'water' },
      { name: 'Terra Flow', element: 'earth' },
      { name: 'Earth Explosion', element: 'earth' },
      { name: 'Rain Dance', element: 'water' },
      { name: 'Geyser', element: 'water' },
      { name: 'Fissure', element: 'earth' },
    ]
  },
  {
    id: '003', name: 'Tempesvara', image: '003_tempesvara.png', elements: [
      { name: 'Water' }, { name: 'Earth' }
    ], weak: ['electric', 'ice', 'wood'], weakPct: 175, veryWeak: ['plant'], veryWeakPct: 200, resistant: ['fire', 'steel', 'poison'], resistantPct: 75, veryResistant: ['rock', 'electric'], veryResistantPct: 25, skills: [
      { name: 'Water Boiling', element: 'water' },
      { name: 'Terra Flow', element: 'earth' },
      { name: 'Earth Explosion', element: 'earth' },
      { name: 'Rain Dance', element: 'water' },
      { name: 'Geyser', element: 'water' },
      { name: 'Fissure', element: 'earth' },
      { name: 'Water Tornado', element: 'water' },
      { name: 'Mud Wave', element: 'earth' },
    ]
  },
  {
    id: '004', name: 'Anky', image: '004_anky.png', elements: [
      { name: 'Plant' }, { name: 'Rock' }
    ], weak: ['insect', 'ice', 'fighter', 'steel'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['electric', 'normal'], resistantPct: 75, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Leaves Buff', element: 'plant' },
      { name: 'Rock Surge', element: 'rock' },
      { name: 'Flower Slash', element: 'plant' },
      { name: 'Leaf Storm', element: 'plant' },
    ]
  },
  {
    id: '005', name: 'Ankylobud', image: '005_ankylobud.png', elements: [
      { name: 'Plant' }, { name: 'Rock' }
    ], weak: ['insect', 'ice', 'fighter', 'steel'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['electric', 'normal'], resistantPct: 75, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Leaves Buff', element: 'plant' },
      { name: 'Rock Surge', element: 'rock' },
      { name: 'Flower Slash', element: 'plant' },
      { name: 'Leaf Storm', element: 'plant' },
      { name: 'Stalagmite Field', element: 'rock' },
      { name: 'Poison Gas', element: 'poison' },
    ]
  },
  {
    id: '006', name: 'Ankylodand', image: '006_ankylodand.png', elements: [
      { name: 'Plant' }, { name: 'Rock' }
    ], weak: ['insect', 'ice', 'fighter', 'steel'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['electric', 'normal'], resistantPct: 75, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Leaves Buff', element: 'plant' },
      { name: 'Rock Surge', element: 'rock' },
      { name: 'Flower Slash', element: 'plant' },
      { name: 'Leaf Storm', element: 'plant' },
      { name: 'Stalagmite Field', element: 'rock' },
      { name: 'Poison Gas', element: 'poison' },
      { name: 'Rock Slide', element: 'rock' },
      { name: 'Leaf Vortex', element: 'plant' },
    ]
  },
  {
    id: '007', name: 'Onthera', image: '007_onthera.png', elements: [
      { name: 'Fire' }
    ], weak: ['earth', 'rock', 'water'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['insect', 'fairy', 'fire', 'plant', 'ice', 'steel', 'wood'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Hot Have', element: 'fire' },
      { name: 'Nova Fire', element: 'fire' },
      { name: 'Lava Boiling', element: 'fire' },
      { name: 'Meteor', element: 'fire' },
    ]
  },
  {
    id: '008', name: 'Parthera', image: '008_parthera.png', elements: [
      { name: 'Fire' }
    ], weak: ['earth', 'rock', 'water'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['insect', 'fairy', 'fire', 'plant', 'ice', 'steel', 'wood'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Hot Have', element: 'fire' },
      { name: 'Nova Fire', element: 'fire' },
      { name: 'Lava Boiling', element: 'fire' },
      { name: 'Meteor', element: 'fire' },
      { name: 'Flame Thrower', element: 'fire' },
      { name: 'Fire Spin', element: 'fire' },
    ]
  },
  {
    id: '009', name: 'Blasthera', image: '009_blasthera.png', elements: [
      { name: 'Fire' }
    ], weak: ['earth', 'rock', 'water'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['insect', 'fairy', 'fire', 'plant', 'ice', 'steel', 'wood'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Hot Have', element: 'fire' },
      { name: 'Nova Fire', element: 'fire' },
      { name: 'Lava Boiling', element: 'fire' },
      { name: 'Meteor', element: 'fire' },
      { name: 'Flame Thrower', element: 'fire' },
      { name: 'Fire Spin', element: 'fire' },
      { name: 'Meteor Shower', element: 'fire' },
      { name: 'Sunstrike Impact', element: 'fire' },
    ]
  },
  {
    id: '010', name: 'Eletropunk', image: '010_eletropunk.png', elements: [
      { name: 'Electric' }, { name: 'Fighter' }
    ], weak: ['earth', 'wood'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['electric', 'flying', 'steel'], resistantPct: 75, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Maesltrom', element: 'electric' },
      { name: 'Eletric Storm', element: 'electric' },
      { name: 'Ultra Shock', element: 'electric' },
      { name: 'Supernova', element: 'electric' },
    ]
  },
  {
    id: '011', name: 'Eletroquidio', image: '011_eletroquidio.png', elements: [
      { name: 'Electric' }, { name: 'Fighter' }
    ], weak: ['earth', 'wood'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['electric', 'flying', 'steel'], resistantPct: 75, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Maesltrom', element: 'electric' },
      { name: 'Eletric Storm', element: 'electric' },
      { name: 'Ultra Shock', element: 'electric' },
      { name: 'Supernova', element: 'electric' },
      { name: 'Short Circuit', element: 'electric' },
      { name: 'Sphere Storm', element: 'electric' },
    ]
  },
  {
    id: '012', name: 'Eletroking', image: '012_eletroking.png', elements: [
      { name: 'Electric' }, { name: 'Fighter' }
    ], weak: ['earth', 'fairy', 'psychic'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['electric', 'steel', 'insect', 'dark', 'rock'], resistantPct: 75, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Maesltrom', element: 'electric' },
      { name: 'Eletric Storm', element: 'electric' },
      { name: 'Ultra Shock', element: 'electric' },
      { name: 'Supernova', element: 'electric' },
      { name: 'Short Circuit', element: 'electric' },
      { name: 'Sphere Storm', element: 'electric' },
      { name: 'Thunder Punch', element: 'electric' },
      { name: 'Comet Punch', element: 'fighter' },
    ]
  },
  {
    id: '013', name: 'Glaziel', image: '013_glaziel.png', elements: [
      { name: 'Ice' }
    ], weak: ['fighter', 'fire', 'rock', 'steel'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['ice', 'wood'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Frozen Spikes', element: 'ice' },
      { name: 'Nova Frost', element: 'ice' },
      { name: 'Blizzard', element: 'ice' },
      { name: 'Frozen Vortex', element: 'ice' },
    ]
  },
  {
    id: '014', name: 'Oriel', image: '014_oriel.png', elements: [
      { name: 'Ice' }
    ], weak: ['fighter', 'fire', 'rock', 'steel'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['ice', 'wood'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Frozen Spikes', element: 'ice' },
      { name: 'Nova Frost', element: 'ice' },
      { name: 'Blizzard', element: 'ice' },
      { name: 'Frozen Vortex', element: 'ice' },
      { name: 'Star Frost', element: 'ice' },
      { name: 'Ice Stalagmites', element: 'ice' },
    ]
  },
  {
    id: '015', name: 'Lupiel', image: '015_lupiel.png', elements: [
      { name: 'Ice' }
    ], weak: ['fighter', 'fire', 'rock', 'steel'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['ice', 'wood'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Frozen Spikes', element: 'ice' },
      { name: 'Nova Frost', element: 'ice' },
      { name: 'Blizzard', element: 'ice' },
      { name: 'Frozen Vortex', element: 'ice' },
      { name: 'Star Frost', element: 'ice' },
      { name: 'Ice Stalagmites', element: 'ice' },
      { name: 'Aurora Borealis', element: 'ice' },
    ]
  },
  {
    id: '016', name: 'Araupi', image: '016_araupi.png', elements: [
      { name: 'Flying' }
    ], weak: ['electric', 'ice', 'rock', 'wood'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['insect', 'fighter', 'plant'], resistantPct: 50, veryResistant: ['earth'], veryResistantPct: 25, skills: [
      { name: 'Air Cut', element: 'flying' },
      { name: 'Feather Explosion', element: 'flying' },
      { name: 'Feather Breeze', element: 'flying' },
      { name: 'Feather Missiles', element: 'flying' },
    ]
  },
  {
    id: '017', name: 'Arinupi', image: '017_arinupi.png', elements: [
      { name: 'Flying' }
    ], weak: ['electric', 'ice', 'rock', 'wood'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['insect', 'fighter', 'plant'], resistantPct: 50, veryResistant: ['earth'], veryResistantPct: 25, skills: [
      { name: 'Air Cut', element: 'flying' },
      { name: 'Feather Explosion', element: 'flying' },
      { name: 'Feather Breeze', element: 'flying' },
      { name: 'Feather Missiles', element: 'flying' },
      { name: 'Circular Wind', element: 'flying' },
      { name: 'Fluff Dust', element: 'flying' },
    ]
  },
  {
    id: '018', name: 'Ararizu', image: '018_ararizu.png', elements: [
      { name: 'Flying' }
    ], weak: ['electric', 'ice', 'rock', 'wood'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['insect', 'fighter', 'plant'], resistantPct: 50, veryResistant: ['earth'], veryResistantPct: 25, skills: [
      { name: 'Air Cut', element: 'flying' },
      { name: 'Feather Explosion', element: 'flying' },
      { name: 'Feather Breeze', element: 'flying' },
      { name: 'Feather Missiles', element: 'flying' },
      { name: 'Circular Wind', element: 'flying' },
      { name: 'Fluff Dust', element: 'flying' },
      { name: 'Sonic Shriek', element: 'flying' },
      { name: 'Feather Tornado', element: 'flying' },
    ]
  },
  {
    id: '019', name: 'Dindoo', image: '019_dindoo.png', elements: [
      { name: 'Ghost' }
    ], weak: ['ghost', 'dark'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['insect', 'poison'], resistantPct: 50, veryResistant: ['fighter', 'normal'], veryResistantPct: 25, skills: [
      { name: 'Soul Cannon', element: 'ghost' },
      { name: 'Pin Shower', element: 'ghost' },
      { name: 'Storm Of Soul', element: 'ghost' },
      { name: 'Apocalypse', element: 'ghost' },
      { name: 'Shadow Eyes', element: 'ghost' },
      { name: 'Soul Shield', element: 'ghost' },
    ]
  },
  {
    id: '020', name: 'Carnagedoo', image: '020_carnagedoo.png', elements: [
      { name: 'Ghost' }
    ], weak: ['ghost', 'dark'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['insect', 'poison'], resistantPct: 50, veryResistant: ['fighter', 'normal'], veryResistantPct: 25, skills: [
      { name: 'Soul Cannon', element: 'ghost' },
      { name: 'Pin Shower', element: 'ghost' },
      { name: 'Storm Of Soul', element: 'ghost' },
      { name: 'Apocalypse', element: 'ghost' },
      { name: 'Shadow Eyes', element: 'ghost' },
      { name: 'Soul Shield', element: 'ghost' },
      { name: 'Lapse', element: 'ghost' },
      { name: 'Breaking Of Souls', element: 'ghost' },
    ]
  },
  {
    id: '021', name: 'Musca', image: '021_musca.png', elements: [
      { name: 'Wood' }, { name: 'Poison' }
    ], weak: ['fire', 'steel', 'earth', 'psychic'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['flying', 'ice', 'water', 'fairy', 'poison'], resistantPct: 75, veryResistant: ['plant', 'electric'], veryResistantPct: 25, skills: [
      { name: 'Wooden Stake', element: 'wood' },
      { name: 'Acid Bubbles', element: 'poison' },
      { name: 'Bark Attack', element: 'wood' },
      { name: 'Acid Rain', element: 'poison' },
    ]
  },
  {
    id: '022', name: 'Mushood', image: '022_mushood.png', elements: [
      { name: 'Wood' }, { name: 'Poison' }
    ], weak: ['fire', 'steel', 'earth', 'psychic'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['flying', 'ice', 'water', 'fairy', 'poison'], resistantPct: 75, veryResistant: ['plant', 'electric'], veryResistantPct: 25, skills: [
      { name: 'Wooden Stake', element: 'wood' },
      { name: 'Acid Bubbles', element: 'poison' },
      { name: 'Bark Attack', element: 'wood' },
      { name: 'Acid Rain', element: 'poison' },
      { name: 'Wood Dust', element: 'wood' },
      { name: 'Poisonous Thorns', element: 'poison' },
    ]
  },
  {
    id: '023', name: 'Champood', image: '023_champood.png', elements: [
      { name: 'Wood' }, { name: 'Poison' }
    ], weak: ['fire', 'steel', 'earth', 'psychic'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['flying', 'ice', 'water', 'fairy', 'poison'], resistantPct: 75, veryResistant: ['plant', 'electric'], veryResistantPct: 25, skills: [
      { name: 'Wooden Stake', element: 'wood' },
      { name: 'Acid Bubbles', element: 'poison' },
      { name: 'Bark Attack', element: 'wood' },
      { name: 'Acid Rain', element: 'poison' },
      { name: 'Wood Dust', element: 'wood' },
      { name: 'Poisonous Thorns', element: 'poison' },
      { name: 'Forest Talons', element: 'wood' },
      { name: 'Toxic Bubbles', element: 'poison' },
    ]
  },
  {
    id: '024', name: 'Misumia', image: '024_misumia.png', elements: [
      { name: 'Insect' }, { name: 'Poison' }
    ], weak: ['fire', 'flying', 'rock', 'psychic'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['wood', 'insect', 'fairy', 'poison'], resistantPct: 75, veryResistant: ['fighter', 'plant'], veryResistantPct: 25, skills: [
      { name: 'Poisonous Thorns', element: 'poison' },
      { name: 'Keratin Cut', element: 'insect' },
      { name: 'Necrotic Bite', element: 'insect' },
      { name: 'Deathrattle Trap', element: 'poison' },
    ]
  },
  {
    id: '025', name: 'Misuveon', image: '025_misuveon.png', elements: [
      { name: 'Insect' }, { name: 'Poison' }
    ], weak: ['fire', 'flying', 'rock', 'psychic'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['wood', 'insect', 'fairy', 'poison'], resistantPct: 75, veryResistant: ['fighter', 'plant'], veryResistantPct: 25, skills: [
      { name: 'Poisonous Thorns', element: 'poison' },
      { name: 'Keratin Cut', element: 'insect' },
      { name: 'Necrotic Bite', element: 'insect' },
      { name: 'Deathrattle Trap', element: 'poison' },
      { name: 'Bug Buzz', element: 'insect' },
      { name: 'Web Jet', element: 'insect' },
    ]
  },
  {
    id: '026', name: 'Thoxveon', image: '026_thoxveon.png', elements: [
      { name: 'Insect' }, { name: 'Poison' }
    ], weak: ['fire', 'flying', 'rock', 'psychic'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['wood', 'insect', 'fairy', 'poison'], resistantPct: 75, veryResistant: ['fighter', 'plant'], veryResistantPct: 25, skills: [
      { name: 'Poisonous Thorns', element: 'poison' },
      { name: 'Keratin Cut', element: 'insect' },
      { name: 'Necrotic Bite', element: 'insect' },
      { name: 'Deathrattle Trap', element: 'poison' },
      { name: 'Bug Buzz', element: 'insect' },
      { name: 'Web Jet', element: 'insect' },
      { name: 'Venom Veil', element: 'poison' },
      { name: 'Insect Claw', element: 'insect' },
    ]
  },
  {
    id: '027', name: 'Seleya', image: '027_seleya.png', elements: [
      { name: 'Plant' }
    ], weak: ['insect', 'fire', 'flying', 'ice', 'poison'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['electric', 'plant', 'earth', 'water'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Seed Cannon', element: 'plant' },
      { name: 'Seed Bomb', element: 'plant' },
      { name: 'Tail Strike', element: 'dragon' },
      { name: 'Bloom', element: 'plant' },
    ]
  },
  {
    id: '028', name: 'Selegon', image: '028_selegon.png', elements: [
      { name: 'Dragon' }, { name: 'Plant' }
    ], weak: ['dragon', 'fairy', 'insect', 'flying', 'poison'], weakPct: 175, veryWeak: ['ice'], veryWeakPct: 200, resistant: ['earth'], resistantPct: 75, veryResistant: ['electric', 'plant', 'water'], veryResistantPct: 25, skills: [
      { name: 'Seed Cannon', element: 'plant' },
      { name: 'Seed Bomb', element: 'plant' },
      { name: 'Tail Strike', element: 'dragon' },
      { name: 'Bloom', element: 'plant' },
      { name: 'Dragon Breath', element: 'dragon' },
      { name: 'Leaf Storm', element: 'plant' },
    ]
  },
  {
    id: '029', name: 'Seledoom', image: '029_seledoom.png', elements: [
      { name: 'Dragon' }, { name: 'Plant' }
    ], weak: ['dragon', 'fairy', 'insect', 'flying', 'poison'], weakPct: 175, veryWeak: ['ice'], veryWeakPct: 200, resistant: ['earth'], resistantPct: 75, veryResistant: ['electric', 'plant', 'water'], veryResistantPct: 25, skills: [
      { name: 'Seed Cannon', element: 'plant' },
      { name: 'Seed Bomb', element: 'plant' },
      { name: 'Tail Strike', element: 'dragon' },
      { name: 'Bloom', element: 'plant' },
      { name: 'Dragon Breath', element: 'dragon' },
      { name: 'Leaf Storm', element: 'plant' },
      { name: 'Dragon Claw', element: 'dragon' },
      { name: 'Dragon Meteor', element: 'dragon' },
    ]
  },
  {
    id: '030', name: 'Selera', image: '030_selera.png', elements: [
      { name: 'Dark' }, { name: 'Plant' }
    ], weak: ['fairy', 'fighter', 'fire', 'flying', 'ice', 'poison'], weakPct: 175, veryWeak: ['insect'], veryWeakPct: 200, resistant: ['ghost', 'dark', 'electric', 'plant', 'earth', 'water'], resistantPct: 75, veryResistant: ['psychic'], veryResistantPct: 25, skills: [
      { name: 'Seed Cannon', element: 'plant' },
      { name: 'Spores', element: 'plant' },
      { name: 'Gloom Burst', element: 'dark' },
      { name: 'Bloom', element: 'plant' },
      { name: 'Tornado Bite', element: 'dark' },
      { name: 'Shadow Tornado', element: 'dark' },
    ]
  },
  {
    id: '031', name: 'Selepthera', image: '031_selepthera.png', elements: [
      { name: 'Dark' }, { name: 'Plant' }
    ], weak: ['fairy', 'fighter', 'fire', 'flying', 'ice', 'poison'], weakPct: 175, veryWeak: ['insect'], veryWeakPct: 200, resistant: ['ghost', 'dark', 'electric', 'plant', 'earth', 'water'], resistantPct: 75, veryResistant: ['psychic'], veryResistantPct: 25, skills: [
      { name: 'Seed Cannon', element: 'plant' },
      { name: 'Spores', element: 'plant' },
      { name: 'Gloom Burst', element: 'dark' },
      { name: 'Bloom', element: 'plant' },
      { name: 'Tornado Bite', element: 'dark' },
      { name: 'Shadow Tornado', element: 'dark' },
      { name: 'Power Of Darkness', element: 'dark' },
      { name: 'Darkness Bite', element: 'dark' },
    ]
  },
  {
    id: '032', name: 'Selygel', image: '032_selygel.png', elements: [
      { name: 'Fairy' }, { name: 'Plant' }
    ], weak: ['steel', 'fire', 'flying', 'ice'], weakPct: 175, veryWeak: ['poison'], veryWeakPct: 200, resistant: ['dark', 'fighter', 'electric', 'plant', 'earth', 'water'], resistantPct: 75, veryResistant: ['dragon'], veryResistantPct: 25, skills: [
      { name: 'Seed Cannon', element: 'plant' },
      { name: 'Spores', element: 'plant' },
      { name: 'Moonblast', element: 'fairy' },
      { name: 'Bloom', element: 'plant' },
      { name: 'Stellar Cascade', element: 'fairy' },
      { name: 'Heal Field', element: 'normal' },
    ]
  },
  {
    id: '033', name: 'Selenyel', image: '033_selenyel.png', elements: [
      { name: 'Fairy' }, { name: 'Plant' }
    ], weak: ['steel', 'fire', 'flying', 'ice'], weakPct: 175, veryWeak: ['poison'], veryWeakPct: 200, resistant: ['dark', 'fighter', 'electric', 'plant', 'earth', 'water'], resistantPct: 75, veryResistant: ['dragon'], veryResistantPct: 25, skills: [
      { name: 'Seed Cannon', element: 'plant' },
      { name: 'Spores', element: 'plant' },
      { name: 'Moonblast', element: 'fairy' },
      { name: 'Bloom', element: 'plant' },
      { name: 'Stellar Cascade', element: 'fairy' },
      { name: 'Heal Field', element: 'normal' },
      { name: 'Beacon Of Beloved', element: 'fairy' },
      { name: 'Fairy Tornado', element: 'fairy' },
    ]
  },
  { id: '034', name: '???', image: '', elements: [], skills: [] },
  { id: '035', name: '???', image: '', elements: [], skills: [] },
  {
    id: '036', name: 'Geoon', image: '036_geoon.png', elements: [
      { name: 'Rock' }
    ], weak: ['fighter', 'plant', 'earth', 'steel', 'water'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['fire', 'flying', 'normal', 'poison'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Stone Eruption', element: 'rock' },
      { name: 'Rock Warden', element: 'rock' },
      { name: 'Granite Spire', element: 'rock' },
      { name: 'Ancient Power', element: 'rock' },
    ]
  },
  {
    id: '037', name: 'Geolith', image: '037_geolith.png', elements: [
      { name: 'Rock' }
    ], weak: ['fighter', 'plant', 'earth', 'steel', 'water'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['fire', 'flying', 'normal', 'poison'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Stone Eruption', element: 'rock' },
      { name: 'Rock Warden', element: 'rock' },
      { name: 'Granite Spire', element: 'rock' },
      { name: 'Ancient Power', element: 'rock' },
      { name: 'Falling Rocks', element: 'rock' },
      { name: 'Ancient Shield', element: 'rock' },
    ]
  },
  {
    id: '038', name: 'Golith', image: '038_golith.png', elements: [
      { name: 'Rock' }
    ], weak: ['fighter', 'plant', 'earth', 'steel', 'water'], weakPct: 175, veryWeak: [], veryWeakPct: 0, resistant: ['fire', 'flying', 'normal', 'poison'], resistantPct: 50, veryResistant: [], veryResistantPct: 0, skills: [
      { name: 'Stone Eruption', element: 'rock' },
      { name: 'Rock Warden', element: 'rock' },
      { name: 'Granite Spire', element: 'rock' },
      { name: 'Ancient Power', element: 'rock' },
      { name: 'Falling Rocks', element: 'rock' },
      { name: 'Ancient Shield', element: 'rock' },
      { name: 'Rock Rampage', element: 'rock' },
      { name: 'Stoneborn Ascension', element: 'rock' },
    ]
  },
];

export const lughs = ref(lughsData);

export function getLugh(id) {
  return lughsData.find((l) => l.id === id) ?? null;
}
