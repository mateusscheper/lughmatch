import { ref } from 'vue';

const elementsData = [
  {
    key: 'water',
    name: 'Água',
    image: 'water.png',
    veryResistant: [],
    resistant: ['fire', 'ice', 'water'],
    weak: ['plant', 'electric'],
    superEffective: ['earth', 'fire'],
  },
  {
    key: 'fire',
    name: 'Fogo',
    image: 'fire.png',
    veryResistant: [],
    resistant: ['fire', 'ice', 'plant', 'steel', 'fairy', 'insect'],
    weak: ['water', 'earth', 'rock'],
    superEffective: ['plant', 'ice', 'steel', 'insect', 'wood'],
  },
  {
    key: 'ice',
    name: 'Gelo',
    image: 'ice.png',
    veryResistant: [],
    resistant: ['ice'],
    weak: ['fire', 'fighter', 'rock', 'steel'],
    superEffective: ['plant', 'flying', 'earth', 'dragon'],
  },
  {
    key: 'electric',
    name: 'Elétrico',
    image: 'electric.png',
    veryResistant: [],
    resistant: ['electric', 'flying', 'steel'],
    weak: ['earth'],
    superEffective: ['water', 'flying'],
  },
  {
    key: 'flying',
    name: 'Voador',
    image: 'flying.png',
    veryResistant: ['earth'],
    resistant: ['plant', 'insect'],
    weak: ['electric', 'ice', 'rock'],
    superEffective: ['plant', 'fighter', 'insect'],
  },
  {
    key: 'plant',
    name: 'Planta',
    image: 'plant.png',
    veryResistant: [],
    resistant: ['water', 'plant', 'electric', 'earth'],
    weak: ['fire', 'ice', 'flying', 'poison', 'insect'],
    superEffective: ['water', 'earth', 'rock'],
  },
  {
    key: 'steel',
    name: 'Aço',
    image: 'steel.png',
    veryResistant: ['poison'],
    resistant: ['normal', 'ice', 'flying', 'plant', 'rock', 'fairy', 'psychic', 'insect', 'dragon', 'steel'],
    weak: ['fire', 'fighter', 'earth'],
    superEffective: ['ice', 'rock', 'fairy'],
  },
  {
    key: 'fighter',
    name: 'Lutador',
    image: 'fighter.png',
    veryResistant: [],
    resistant: ['insect', 'dark', 'rock'],
    weak: ['flying', 'psychic', 'fairy'],
    superEffective: ['normal', 'ice', 'rock', 'dark', 'steel'],
  },
  {
    key: 'earth',
    name: 'Terra',
    image: 'earth.png',
    veryResistant: ['electric'],
    resistant: ['rock', 'poison'],
    weak: ['water', 'plant', 'ice'],
    superEffective: ['fire', 'electric', 'rock', 'poison', 'steel'],
  },
  {
    key: 'fairy',
    name: 'Fada',
    image: 'fairy.png',
    veryResistant: ['dragon'],
    resistant: ['fighter', 'dark', 'insect'],
    weak: ['steel', 'poison'],
    superEffective: ['fighter', 'dark', 'dragon'],
  },
  {
    key: 'psychic',
    name: 'Psíquico',
    image: 'psychic.png',
    veryResistant: [],
    resistant: ['psychic', 'fighter'],
    weak: ['dark', 'insect', 'ghost'],
    superEffective: ['fighter', 'poison'],
  },
  {
    key: 'poison',
    name: 'Veneno',
    image: 'poison.png',
    veryResistant: [],
    resistant: ['plant', 'fighter', 'fairy', 'poison', 'insect'],
    weak: ['earth', 'psychic'],
    superEffective: ['plant', 'fairy'],
  },
  {
    key: 'dragon',
    name: 'Dragão',
    image: 'dragon.png',
    veryResistant: [],
    resistant: ['water', 'fire', 'plant', 'electric'],
    weak: ['ice', 'fairy', 'dragon'],
    superEffective: ['dragon'],
  },
  {
    key: 'wood',
    name: 'Madeira',
    image: 'wood.png',
    veryResistant: [],
    resistant: ['water', 'plant', 'electric', 'earth'],
    weak: ['fire', 'flying', 'poison', 'insect'],
    superEffective: ['water', 'earth', 'rock'],
  },
  {
    key: 'ghost',
    name: 'Fantasma',
    image: 'ghost.png',
    veryResistant: ['normal', 'fighter'],
    resistant: ['poison', 'insect'],
    weak: ['dark', 'ghost'],
    superEffective: ['psychic', 'ghost'],
  },
  {
    key: 'insect',
    name: 'Inseto',
    image: 'insect.png',
    veryResistant: [],
    resistant: ['plant', 'fighter', 'earth'],
    weak: ['fire', 'flying', 'rock'],
    superEffective: ['plant', 'psychic', 'dark'],
  },
  {
    key: 'rock',
    name: 'Pedra',
    image: 'rock.png',
    veryResistant: [],
    resistant: ['fire', 'flying', 'normal', 'poison'],
    weak: ['water', 'plant', 'fighter', 'earth', 'steel'],
    superEffective: ['fire', 'ice', 'flying', 'insect'],
  },
  {
    key: 'dark',
    name: 'Noturno',
    image: 'dark.png',
    veryResistant: ['psychic'],
    resistant: ['dark', 'ghost'],
    weak: ['fighter', 'fairy', 'insect'],
    superEffective: ['psychic', 'ghost'],
  },
  {
    key: 'normal',
    name: 'Normal',
    image: 'normal.png',
    veryResistant: ['ghost'],
    resistant: [],
    weak: ['fighter'],
    superEffective: [],
  },
  {
    key: 'divine',
    name: 'Divino',
    image: 'divine.png',
    veryResistant: [],
    resistant: ['dark', 'fire', 'ice', 'plant', 'water', 'electric', 'flying', 'earth', 'rock', 'fairy', 'psychic', 'poison', 'dragon'],
    weak: [],
    superEffective: ['dark', 'fire', 'ice', 'plant', 'water', 'electric', 'flying', 'earth', 'rock', 'fairy', 'psychic', 'poison', 'dragon'],
  },
];

export const elements = ref(elementsData);

export function getElement(key) {
  return elementsData.find((e) => e.key === key) ?? null;
}

export function getCombinedMatchup(elementKeys) {
  const result = {
    veryResistant: new Set(),
    resistant: new Set(),
    weak: new Set(),
    superEffective: new Set(),
  };

  for (const key of elementKeys) {
    const el = getElement(key);
    if (!el) continue;
    el.veryResistant.forEach((k) => result.veryResistant.add(k));
    el.resistant.forEach((k) => result.resistant.add(k));
    el.weak.forEach((k) => result.weak.add(k));
    el.superEffective.forEach((k) => result.superEffective.add(k));
  }

  return {
    veryResistant: [...result.veryResistant],
    resistant: [...result.resistant],
    weak: [...result.weak],
    superEffective: [...result.superEffective],
  };
}
