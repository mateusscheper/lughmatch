<script setup>
import { onMounted } from 'vue';
import Button from 'primevue/button';
import { currentLanguage, loadLanguage, setLanguage, t } from '@/utils/i18n.js';
import lughWorldIcon from '@/assets/img/lugh_world.png';
import discordIcon from '@/assets/img/discord_icon.ico';
import steamIcon from '@/assets/img/steam_icon.ico';
import githubIcon from '@/assets/img/github_icon.png';
import flagBR from '@/assets/img/flags/BR.svg';
import flagUS from '@/assets/img/flags/US.svg';

onMounted(() => loadLanguage());
</script>

<template>
  <div class="app-container">
    <nav class="navbar">
      <div class="navbar-left">
        <span class="navbar-title">Lughmatch</span>
      </div>
      <div class="navbar-right">
        <div class="navbar-links">
          <Button
            :class="{ 'lang-active': currentLanguage === 'pt' }"
            @click="setLanguage('pt')"
            text
            size="small"
          >
            <img :src="flagBR" alt="PT-BR" class="flag-icon" />
          </Button>
          <Button
            :class="{ 'lang-active': currentLanguage === 'en' }"
            @click="setLanguage('en')"
            text
            size="small"
          >
            <img :src="flagUS" alt="EN" class="flag-icon" />
          </Button>
          <Button
            as="a"
            href="https://www.lughworld.com"
            target="_blank"
            rel="noopener"
            text
            rounded
            title="Site"
          >
            <img :src="lughWorldIcon" alt="Site" class="navbar-icon" />
          </Button>
          <Button
            as="a"
            href="https://discord.com/invite/lugh-world-911302214998446111"
            target="_blank"
            rel="noopener"
            text
            rounded
            title="Discord"
          >
            <img :src="discordIcon" alt="Discord" class="navbar-icon" />
          </Button>
          <Button
            as="a"
            href="https://store.steampowered.com/app/3234720/Lugh_World/"
            target="_blank"
            rel="noopener"
            text
            rounded
            title="Steam"
          >
            <img :src="steamIcon" alt="Steam" class="navbar-icon" />
          </Button>
          <div class="navbar-separator"></div>
          <Button
            as="a"
            href="https://github.com/mateusscheper/lughmatch"
            target="_blank"
            rel="noopener"
            text
            rounded
            title="GitHub"
          >
            <img :src="githubIcon" alt="GitHub" class="navbar-icon" />
          </Button>
        </div>
      </div>
    </nav>
    <router-view />
    <footer class="app-footer">
      <span>{{ t('footer.disclaimer') }}</span>
    </footer>
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  height: 50px;
  background: #fff;
  border-bottom: 1px solid #ddd;
  flex-shrink: 0;
}

.navbar-title {
  font-size: 1.4rem;
  font-weight: 800;
  color: #2196f3;
}

.navbar-right {
  display: flex;
  align-items: center;
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.navbar-links :deep(a) {
  text-decoration: none;
}

.navbar-links :deep(.p-button) {
  font-size: 1.1rem;
}

.navbar-links :deep(.p-button .p-button-icon) {
  font-size: 1.3rem;
}

.navbar-separator {
  width: 1px;
  height: 24px;
  background: #ccc;
  margin: 0 0.5rem;
}

.lang-active {
  font-weight: 700;
  text-decoration: underline;
}

.navbar-icon {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.flag-icon {
  width: 28px;
  height: 20px;
  border-radius: 3px;
  object-fit: cover;
}

.app-footer {
  padding: 0.75rem 1.5rem;
  text-align: center;
  font-size: 0.75rem;
  color: #888;
  border-top: 1px solid #ddd;
  background: #fafafa;
  flex-shrink: 0;
}
</style>
