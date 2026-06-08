<script setup lang="ts">
import { KeyRound, MapPin, PhoneCall } from 'lucide-vue-next'
import { siteData } from '~/data/siteData'

const footerServices = [
  'Ev çilingir',
  'Oto çilingir / oto kilit',
  'Kasa çilingir',
  'Kilit değişimi'
] as const
</script>

<template>
  <footer class="app-footer">
    <div class="container app-footer__grid">
      <div class="app-footer__brand">
        <NuxtLink class="app-footer__logo" to="/" aria-label="Oktar Anahtarcılık ana sayfa">
          <span aria-hidden="true">
            <KeyRound :size="22" :stroke-width="2.25" />
          </span>
          <strong>{{ siteData.businessName }}</strong>
        </NuxtLink>
        <p>
          Oktar Anahtarcılık; ev, oto, kasa, kapı ve kilit çözümleri için güvenilir
          iletişim noktasıdır.
        </p>
      </div>

      <div class="app-footer__column">
        <strong class="app-footer__heading">İletişim</strong>
        <a :href="siteData.phoneHref">
          <PhoneCall :size="17" :stroke-width="2.2" />
          {{ siteData.phoneDisplay }}
        </a>
        <span>
          <MapPin :size="17" :stroke-width="2.2" />
          {{ siteData.address }}
        </span>
      </div>

      <div class="app-footer__column">
        <strong class="app-footer__heading">Hizmetler</strong>
        <a v-for="service in footerServices" :key="service" href="#hizmetler">{{ service }}</a>
      </div>
    </div>

    <div class="container app-footer__bottom">
      <span>© 2026 Oktar Anahtarcılık. Tüm hakları saklıdır.</span>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  border-top: 1px solid rgb(255 255 255 / 0.1);
  background:
    radial-gradient(circle at 12% 0%, rgb(245 158 11 / 0.12), transparent 30%),
    linear-gradient(135deg, #0f172a 0%, #111827 58%, #1e293b 100%);
  color: rgb(226 232 240 / 0.76);
}

.app-footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.9fr) minmax(180px, 0.55fr);
  gap: clamp(30px, 5vw, 64px);
  padding: 68px 0 var(--space-12);
}

.app-footer__logo {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  color: #ffffff;
}

.app-footer__logo span {
  display: inline-flex;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgb(245 158 11 / 0.28);
  border-radius: var(--radius-sm);
  background: rgb(255 255 255 / 0.08);
  color: var(--color-gold-light);
}

.app-footer__logo strong {
  font-size: 19px;
  line-height: 1.1;
}

.app-footer__brand p {
  max-width: 460px;
  margin: var(--space-5) 0 0;
  color: rgb(226 232 240 / 0.72);
  line-height: 1.7;
}

.app-footer__column {
  display: grid;
  align-content: start;
  gap: var(--space-3);
}

.app-footer__heading {
  margin: 0 0 var(--space-2);
  color: #ffffff;
  font-size: 15px;
  font-weight: 850;
}

.app-footer__column a,
.app-footer__column span {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  color: rgb(226 232 240 / 0.72);
  font-size: 14px;
  font-weight: 650;
  line-height: 1.55;
}

.app-footer__column a {
  transition: color var(--transition-fast);
}

.app-footer__column a:hover {
  color: var(--color-gold-light);
}

.app-footer__column svg {
  flex: 0 0 auto;
  margin-top: 3px;
  color: var(--color-gold-light);
}

.app-footer__bottom {
  border-top: 1px solid rgb(255 255 255 / 0.1);
  padding: var(--space-5) 0;
  color: rgb(226 232 240 / 0.58);
  font-size: 13px;
  font-weight: 650;
}

@media (max-width: 900px) {
  .app-footer__grid {
    grid-template-columns: 1fr 1fr;
  }

  .app-footer__brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 620px) {
  .app-footer__grid {
    grid-template-columns: 1fr;
    padding-top: var(--space-16);
  }
}

@media (max-width: 720px) {
  .app-footer {
    padding-bottom: calc(86px + env(safe-area-inset-bottom));
  }
}
</style>
