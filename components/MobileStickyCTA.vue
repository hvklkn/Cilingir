<script setup lang="ts">
import { MessageCircle, PhoneCall } from 'lucide-vue-next'
import { siteData } from '~/data/siteData'
</script>

<template>
  <div class="mobile-sticky-cta" aria-label="Mobil hızlı iletişim">
    <a class="mobile-sticky-cta__call" :href="siteData.phoneHref">
      <PhoneCall :size="18" :stroke-width="2.2" />
      Hemen Ara
    </a>
    <a
      class="mobile-sticky-cta__whatsapp"
      :href="siteData.whatsappHref"
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle :size="18" :stroke-width="2.2" />
      WhatsApp
    </a>
  </div>
</template>

<style scoped>
.mobile-sticky-cta {
  position: fixed;
  right: 14px;
  bottom: calc(12px + env(safe-area-inset-bottom));
  left: 14px;
  z-index: 60;
  display: none;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2);
  border: 1px solid rgb(255 255 255 / 0.76);
  border-radius: var(--radius-xl);
  background: rgb(255 255 255 / 0.92);
  padding: var(--space-2);
  box-shadow: 0 18px 50px rgb(15 23 42 / 0.18);
  backdrop-filter: blur(18px);
}

.mobile-sticky-cta a {
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border-radius: var(--radius-md);
  padding: 14px 12px;
  font-size: 14px;
  font-weight: 850;
  line-height: 1;
}

.mobile-sticky-cta__call {
  background: var(--color-navy);
  color: #ffffff;
  box-shadow: 0 12px 28px rgb(15 23 42 / 0.16);
}

.mobile-sticky-cta__whatsapp {
  border: 1px solid rgb(18 140 126 / 0.22);
  background: rgb(18 140 126 / 0.08);
  color: #115e59;
}

@media (max-width: 720px) {
  .mobile-sticky-cta {
    display: grid;
  }
}
</style>
