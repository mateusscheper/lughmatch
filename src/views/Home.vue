<script setup>
import { ref } from 'vue';
import LughCard from '@/components/LughCard.vue';
import { lughs } from '@/data/lughs.js';
import bgImage from '@/assets/img/bg.png';

const leftLugh = ref(null);
const rightLugh = ref(null);
</script>

<template>
  <div class="home" :style="{ backgroundImage: `url(${bgImage})` }">
    <div class="comparison-panel">
      <div class="comparison-container">
        <LughCard :lughs="lughs" side="left" :opponent="rightLugh" @select="(l) => leftLugh = l" />
        <div class="vs-separator">✕</div>
        <LughCard :lughs="lughs" side="right" :opponent="leftLugh" @select="(l) => rightLugh = l" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  padding: 2rem;
  flex: 1;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.home::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.75);
  pointer-events: none;
  z-index: 0;
}

.home > * {
  position: relative;
  z-index: 1;
}

.comparison-panel {
  background: rgba(255, 255, 255, 0.5);
  border: 2px solid #333;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  padding: 1.5rem;
  width: fit-content;
}

.comparison-container {
  display: flex;
  justify-content: center;
  gap: 1rem;
  align-items: stretch;
}

.vs-separator {
  font-size: 3rem;
  color: #000;
  font-weight: 900;
  user-select: none;
  align-self: center;
}
</style>
