<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import Listbox from 'primevue/listbox';
import Select from 'primevue/select';
import Fieldset from 'primevue/fieldset';
import { getCombinedMatchup, getElement } from '@/data/elements.js';
import { t } from '@/utils/i18n.js';

const isCompact = ref(window.innerWidth < 1495);
function onResize() { isCompact.value = window.innerWidth < 1495; }
onMounted(() => window.addEventListener('resize', onResize));
onUnmounted(() => window.removeEventListener('resize', onResize));

const props = defineProps({
  lughs: { type: Array, required: true },
  side: { type: String, default: 'left' },
  opponent: { type: Object, default: null },
});

const emit = defineEmits(['select']);

const selectedLugh = ref(props.lughs[0] ?? null);

watch(selectedLugh, (lugh) => {
  emit('select', lugh);
}, { immediate: true });

const lughModules = import.meta.glob('@/assets/img/lughs/*', { eager: true });
const elementModules = import.meta.glob('@/assets/img/elements/*', { eager: true });

function getImage(filename) {
  if (!filename) return '';
  const key = `/src/assets/img/lughs/${filename}`;
  return lughModules[key]?.default ?? '';
}

function getElementImage(filename) {
  if (!filename) return '';
  const key = `/src/assets/img/elements/${filename}`;
  return elementModules[key]?.default ?? '';
}

function getElementImageByName(elementName) {
  if (!elementName) return '';
  const el = getElement(elementName.toLowerCase());
  return el ? getElementImage(el.image) : '';
}

function resolveElements(keys) {
  return keys.map((k) => getElement(k)).filter(Boolean);
}

function lughLabel(lugh) {
  return `#${lugh.id} ${lugh.name}`;
}

const matchup = computed(() => {
  if (!selectedLugh.value) return null;
  const lugh = selectedLugh.value;
  if (lugh.weak || lugh.veryWeak || lugh.resistant || lugh.veryResistant) {
    return {
      weak: lugh.weak ?? [],
      veryResistant: lugh.veryWeak ?? [],
      superEffective: lugh.veryResistant ?? [],
      resistant: lugh.resistant ?? [],
    };
  }
  if (!lugh.elements?.length) return null;
  const keys = lugh.elements.map((e) => e.name.toLowerCase());
  return getCombinedMatchup(keys);
});

const categories = computed(() => {
  const lugh = selectedLugh.value;
  if (!lugh) return [];
  return [
    { key: 'weak', label: t('matchup.weak'), pct: lugh.weakPct },
    { key: 'veryResistant', label: t('matchup.veryWeak'), pct: lugh.veryWeakPct },
    { key: 'resistant', label: t('matchup.resistant'), pct: lugh.resistantPct },
    { key: 'superEffective', label: t('matchup.veryResistant'), pct: lugh.veryResistantPct },
  ];
});

const MAX_SKILLS = 8;

const paddedSkills = computed(() => {
  const skills = selectedLugh.value?.skills ?? [];
  const padded = [...skills];
  while (padded.length < MAX_SKILLS) {
    padded.push(null);
  }
  return padded;
});

function findOpponentMatchup(skillElement) {
  if (!props.opponent) return null;
  const opp = props.opponent;
  const el = skillElement.toLowerCase();

  if ((opp.veryWeak ?? []).includes(el)) return { type: 'veryWeak', pct: opp.veryWeakPct ?? 0 };
  if ((opp.weak ?? []).includes(el)) return { type: 'weak', pct: opp.weakPct ?? 0 };
  if ((opp.veryResistant ?? []).includes(el)) return { type: 'veryResistant', pct: opp.veryResistantPct ?? 0 };
  if ((opp.resistant ?? []).includes(el)) return { type: 'resistant', pct: opp.resistantPct ?? 0 };

  return null;
}

function getSkillEffectiveness(skill) {
  if (!props.opponent || !skill.element) return '';
  const match = findOpponentMatchup(skill.element);
  if (!match) return '';
  if (match.type === 'veryWeak' || match.type === 'weak') return 'super-effective';
  if (match.type === 'veryResistant') return 'very-not-effective';
  if (match.type === 'resistant') return 'not-effective';
  return '';
}

function getSkillDamageModifier(skill) {
  if (!props.opponent || !skill.element) return null;
  const match = findOpponentMatchup(skill.element);
  if (!match || match.pct === 0) return null;
  const diff = match.pct - 100;
  if (diff === 0) return null;
  return {
    text: diff > 0 ? `+${diff}%` : `${diff}%`,
    positive: diff > 0,
  };
}
</script>

<template>
  <div class="lugh-card" :class="{ 'reverse': side === 'right', 'compact': isCompact }">
    <Listbox
      v-if="!isCompact"
      v-model="selectedLugh"
      :options="lughs"
      filter
      :filterFields="['id', 'name']"
      scrollHeight="100%"
      class="lugh-listbox"
    >
      <template #option="{ option }">
        <div class="lugh-option">
          <img v-if="option.image" :src="getImage(option.image)" :alt="option.name" class="lugh-option-icon" />
          <span>#{{ option.id }} {{ option.name }}</span>
        </div>
      </template>
    </Listbox>

    <div v-if="selectedLugh" class="lugh-detail">
      <Select
        v-if="isCompact"
        v-model="selectedLugh"
        :options="lughs"
        :optionLabel="lughLabel"
        :placeholder="t('lugh.selectPlaceholder')"
        filter
        :filterFields="['id', 'name']"
        class="lugh-select-compact"
      >
        <template #value="{ value }">
          <div v-if="value" class="lugh-option">
            <img v-if="value.image" :src="getImage(value.image)" :alt="value.name" class="lugh-option-icon" />
            <span>#{{ value.id }} {{ value.name }}</span>
          </div>
          <span v-else>{{ t('lugh.selectPlaceholder') }}</span>
        </template>
        <template #option="{ option }">
          <div class="lugh-option">
            <img v-if="option.image" :src="getImage(option.image)" :alt="option.name" class="lugh-option-icon" />
            <span>#{{ option.id }} {{ option.name }}</span>
          </div>
        </template>
      </Select>
      <div class="lugh-content" :class="{ 'reverse': side === 'right' }">
        <Fieldset v-if="matchup" :legend="t('matchup.title')" class="matchup-fieldset">
          <div class="matchup-table">
            <div v-for="cat in categories" :key="cat.key" class="matchup-row">
              <div class="matchup-label">{{ cat.label }}<span v-if="cat.pct"> ({{ cat.pct }}%)</span></div>
              <div class="matchup-icons">
                <img v-for="el in resolveElements(matchup[cat.key])" :key="el.key"
                  :src="getElementImage(el.image)" :alt="el.name" :title="el.name" class="matchup-icon" />
                <span v-if="matchup[cat.key].length === 0" class="empty">—</span>
              </div>
            </div>
          </div>
        </Fieldset>

        <div class="lugh-display" :class="{ 'reverse': side === 'right' }">
          <div class="lugh-info">
            <span class="lugh-id-name">#{{ selectedLugh.id }} {{ selectedLugh.name }}</span>
            <img :src="getImage(selectedLugh.image)" :alt="selectedLugh.name" class="lugh-image" />
          </div>
          <div class="elements-grid">
            <img v-for="el in selectedLugh.elements" :key="el.name"
              :src="getElementImageByName(el.name)" :alt="el.name" :title="el.name" class="element-image" />
          </div>
        </div>
      </div>

      <Fieldset :legend="t('skills.title')" class="skills-fieldset">
        <div class="skills-list">
          <div v-for="(skill, idx) in paddedSkills" :key="idx" class="skill-row"
            :class="skill ? getSkillEffectiveness(skill) : 'skill-empty'">
            <template v-if="skill">
              <span class="skill-name">{{ skill.name }}</span>
              <span v-if="getSkillDamageModifier(skill)"
                class="skill-modifier"
                :class="getSkillDamageModifier(skill).positive ? 'modifier-positive' : 'modifier-negative'">
                {{ getSkillDamageModifier(skill).text }}
              </span>
              <div class="skill-element">
                <img :src="getElementImage(getElement(skill.element)?.image ?? '')" :alt="skill.element"
                  class="skill-element-icon" />
                <span>{{ t('elements.' + skill.element) }}</span>
              </div>
            </template>
            <span v-else class="skill-name">&nbsp;</span>
          </div>
        </div>
      </Fieldset>
    </div>
  </div>
</template>

<style scoped>
.lugh-card {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  gap: 1rem;
}

.lugh-card.reverse {
  flex-direction: row-reverse;
}

.lugh-card.compact {
  flex-direction: column;
  align-items: center;
}

.lugh-card.compact.reverse {
  flex-direction: column;
}

.lugh-listbox {
  width: 220px;
  flex-shrink: 0;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
}

.lugh-listbox :deep(.p-listbox-list-container) {
  flex: 1;
  overflow: auto;
  min-height: 0;
}

.lugh-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.lugh-option-icon {
  width: 32px;
  height: 32px;
  object-fit: cover;
  border-radius: 4px;
}

.lugh-select-compact {
  width: 100%;
  max-width: 300px;
}

.lugh-detail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.lugh-content {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
}

.lugh-content.reverse {
  flex-direction: row-reverse;
}

.lugh-display {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
}

.lugh-display.reverse {
  flex-direction: row-reverse;
}

.lugh-image {
  width: 65px;
  height: 65px;
  object-fit: cover;
  border-radius: 8px;
}

.lugh-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.lugh-id-name {
  font-weight: 700;
  font-size: 0.85rem;
  white-space: nowrap;
}

.elements-grid {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.25rem;
}

.element-image {
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 4px;
}

.matchup-table {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 160px;
}

.matchup-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.matchup-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #555;
}

.matchup-icons {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  align-items: center;
}

.matchup-icon {
  width: 24px;
  height: 24px;
  object-fit: cover;
  border-radius: 4px;
}

.empty {
  color: #aaa;
  font-size: 0.8rem;
}

.skills-list {
  width: 350px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.skill-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  background: #f8f6f2;
  border-radius: 8px;
  min-height: 2.5rem;
}

.skill-row.skill-empty {
  visibility: hidden;
}

.skill-name {
  flex: 1;
  font-weight: 500;
}

.skill-element {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
}

.skill-modifier {
  font-size: 0.75rem;
  font-weight: 700;
  white-space: nowrap;
}

.modifier-positive {
  color: #2e7d32;
}

.modifier-negative {
  color: #c62828;
}

.skill-element-icon {
  width: 24px;
  height: 24px;
  object-fit: cover;
  border-radius: 4px;
}

.skill-row.super-effective {
  animation: glow-strong 1.5s ease-in-out infinite;
}

.skill-row.not-effective {
  animation: glow-weak-red 2s ease-in-out infinite;
}

.skill-row.very-not-effective {
  animation: glow-strong-red 1.5s ease-in-out infinite;
}

@keyframes glow-strong {
  0%, 100% { box-shadow: 0 0 6px 2px rgba(255, 255, 255, 0.4); }
  50% { box-shadow: 0 0 14px 5px rgba(255, 255, 255, 0.85); }
}

@keyframes glow-weak-red {
  0%, 100% { box-shadow: 0 0 4px 1px rgba(220, 60, 60, 0.25); }
  50% { box-shadow: 0 0 8px 3px rgba(220, 60, 60, 0.45); }
}

@keyframes glow-strong-red {
  0%, 100% { box-shadow: 0 0 6px 2px rgba(200, 30, 30, 0.5); }
  50% { box-shadow: 0 0 14px 5px rgba(200, 30, 30, 0.85); }
}
</style>
