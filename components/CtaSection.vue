<script setup lang="ts">
import { MessageCircle, PhoneCall } from 'lucide-vue-next'
import { siteData } from '~/data/siteData'
</script>

<template>
  <section class="cta-section-wrapper section">
    <div class="container">
      <div class="cta-section">
        <div class="cta-section__content">
          <p class="cta-section__eyebrow">Acil iletişim</p>
          <h2>Kapıda mı kaldınız?</h2>
          <p>Durumunuzu anlatın, size en uygun çözüm için hemen iletişime geçin.</p>
          <a class="cta-section__phone" :href="siteData.phoneHref">{{ siteData.phoneDisplay }}</a>
          <span class="cta-section__trust">Doğrudan Ömer Oktar ile iletişim kurabilirsiniz.</span>
        </div>

        <div class="cta-section__actions">
          <a class="btn cta-section__call" :href="siteData.phoneHref">
            <PhoneCall :size="19" :stroke-width="2.2" />
            Hemen Ara
          </a>
          <a
            class="btn cta-section__whatsapp"
            :href="siteData.whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle :size="19" :stroke-width="2.2" />
            WhatsApp’tan Yaz
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section-wrapper {
  background: var(--color-bg);
}

.cta-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: var(--space-8);
  align-items: center;
  border: 1px solid rgb(255 255 255 / 0.12);
  border-radius: var(--radius-xl);
  background:
    radial-gradient(circle at 82% 18%, rgb(245 158 11 / 0.18), transparent 28%),
    radial-gradient(circle at 12% 90%, rgb(217 119 6 / 0.11), transparent 32%),
    linear-gradient(135deg, #0f172a 0%, #111827 52%, #1e293b 100%);
  padding: clamp(28px, 5vw, 54px);
  box-shadow: 0 26px 70px rgb(15 23 42 / 0.2);
}

.cta-section::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(rgb(255 255 255 / 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgb(255 255 255 / 0.055) 1px, transparent 1px);
  background-size: 34px 34px;
  mask-image: linear-gradient(125deg, #000 0%, transparent 72%);
}

.cta-section__content {
  max-width: 680px;
}

.cta-section__eyebrow {
  margin: 0 0 var(--space-3);
  color: var(--color-gold-light);
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.cta-section h2 {
  margin: 0;
  color: #ffffff;
  font-size: clamp(32px, 4.4vw, 50px);
  font-weight: 840;
  line-height: 1.04;
}

.cta-section p {
  max-width: 560px;
  margin: var(--space-4) 0 0;
  color: rgb(226 232 240 / 0.82);
  font-size: 17px;
  line-height: 1.65;
}

.cta-section__phone {
  display: inline-block;
  margin-top: var(--space-6);
  color: #ffffff;
  font-size: clamp(28px, 3.4vw, 38px);
  font-weight: 850;
  line-height: 1;
}

.cta-section__trust {
  display: block;
  margin-top: var(--space-4);
  color: rgb(255 255 255 / 0.68);
  font-size: 14px;
  font-weight: 700;
}

.cta-section__actions {
  display: grid;
  gap: var(--space-3);
  min-width: 220px;
}

.cta-section__actions .btn {
  min-height: 54px;
  padding: 16px 22px;
}

.cta-section__call {
  background: #ffffff;
  color: var(--color-navy);
  box-shadow: 0 18px 40px rgb(0 0 0 / 0.16);
}

.cta-section__call:hover {
  background: rgb(248 250 252 / 0.96);
}

.cta-section__whatsapp {
  border-color: rgb(18 140 126 / 0.24);
  background: rgb(255 255 255 / 0.08);
  color: #ccfbf1;
  box-shadow: none;
}

.cta-section__whatsapp:hover {
  border-color: rgb(18 140 126 / 0.4);
  background: rgb(18 140 126 / 0.14);
  color: #ffffff;
}

@media (max-width: 780px) {
  .cta-section {
    grid-template-columns: 1fr;
    border-radius: var(--radius-xl);
  }

  .cta-section__actions {
    min-width: 0;
  }
}
</style>
