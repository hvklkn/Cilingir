<script setup lang="ts">
import { PhoneCall } from 'lucide-vue-next'
import { siteData } from '~/data/siteData'
</script>

<template>
  <div class="app-top-bar">
    <div class="container app-top-bar__inner">
      <span class="app-top-bar__text">Maarif Mahallesi ve çevresinde anahtarcılık hizmeti</span>
      <a class="app-top-bar__phone" :href="siteData.phoneHref" aria-label="Oktar Anahtarcılık telefon numarası">
        <PhoneCall :size="14" :stroke-width="2" />
        <span>{{ siteData.phoneDisplay }}</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.app-top-bar {
  border-bottom: 1px solid rgb(226 232 240 / 0.72);
  background: var(--color-navy);
  color: rgb(255 255 255 / 0.74);
  font-size: 13px;
  line-height: 1;
}

.app-top-bar__inner {
  display: flex;
  min-height: 34px;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.app-top-bar__text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.app-top-bar__phone {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 7px;
  color: #ffffff;
  font-weight: 700;
  transition: color var(--transition-fast);
}

.app-top-bar__phone:hover {
  color: var(--color-gold-light);
}

@media (max-width: 560px) {
  .app-top-bar {
    font-size: 12px;
  }

  .app-top-bar__inner {
    min-height: 32px;
  }

  .app-top-bar__text {
    max-width: 52vw;
  }
}
</style>
