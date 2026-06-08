<script setup lang="ts">
import { CheckCircle2, MessageSquareText, ShieldCheck } from 'lucide-vue-next'

const highlights = ['Yerel hizmet', 'Doğrudan iletişim', 'Net bilgilendirme'] as const

const checklist = [
  'Doğrudan usta ile iletişim',
  'Yerel ve ulaşılabilir işletme',
  'Net bilgilendirme',
  'Temiz ve dikkatli işçilik',
  'İhtiyaca uygun çözüm'
] as const
</script>

<template>
  <section id="neden-biz" class="why-us-section section surface-band">
    <div class="container why-us-section__inner">
      <div class="why-us-section__content">
        <p class="section__eyebrow">Neden Oktar Anahtarcılık?</p>
        <h2 class="section__title">Anahtar ve kilit işlerinizde güvenilir iletişim önemlidir.</h2>
        <p class="section__text">
          Oktar Anahtarcılık, ihtiyaç duyduğunuz anda ulaşabileceğiniz, yerel ve güven odaklı
          bir anahtarcılık hizmeti sunar.
        </p>

        <div class="why-us-section__stats" aria-label="Güven bilgileri">
          <span v-for="item in highlights" :key="item">
            <ShieldCheck :size="17" :stroke-width="2.2" />
            {{ item }}
          </span>
        </div>
      </div>

      <div class="why-us-section__cards">
        <article v-for="item in checklist" :key="item" class="why-card">
          <span class="why-card__icon" aria-hidden="true">
            <CheckCircle2 :size="20" :stroke-width="2.25" />
          </span>
          <span>{{ item }}</span>
        </article>
        <article class="why-card why-card--accent">
          <span class="why-card__icon" aria-hidden="true">
            <MessageSquareText :size="20" :stroke-width="2.25" />
          </span>
          <span>İletişim süreci sade ve anlaşılır ilerler.</span>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why-us-section {
  position: relative;
  overflow: hidden;
}

.why-us-section::before {
  content: "";
  position: absolute;
  top: 12%;
  right: -120px;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(245 158 11 / 0.12), transparent 68%);
  pointer-events: none;
}

.why-us-section__inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(360px, 1fr);
  gap: clamp(34px, 5vw, 64px);
  align-items: center;
}

.why-us-section__content {
  max-width: 610px;
}

.why-us-section__stats {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.why-us-section__stats span {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: #ffffff;
  color: var(--color-navy-soft);
  padding: 10px 13px;
  font-size: 13px;
  font-weight: 800;
  box-shadow: var(--shadow-xs);
}

.why-us-section__stats svg {
  color: var(--color-gold-dark);
}

.why-us-section__cards {
  display: grid;
  gap: var(--space-3);
}

.why-card {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  border: 1px solid rgb(226 232 240 / 0.95);
  border-radius: var(--radius-md);
  background: rgb(255 255 255 / 0.94);
  padding: var(--space-4);
  color: var(--color-navy);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.35;
  box-shadow: var(--shadow-xs);
  transition:
    transform var(--transition-fast),
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);
}

.why-card:hover {
  border-color: rgb(217 119 6 / 0.34);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

.why-card__icon {
  display: inline-flex;
  width: 38px;
  height: 38px;
  flex: 0 0 38px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgb(217 119 6 / 0.16);
  border-radius: var(--radius-sm);
  background: rgb(245 158 11 / 0.06);
  color: var(--color-gold-dark);
}

.why-card--accent {
  background:
    linear-gradient(135deg, rgb(15 23 42 / 0.98), rgb(30 41 59 / 0.98)),
    var(--color-navy);
  color: #ffffff;
}

.why-card--accent .why-card__icon {
  border-color: rgb(245 158 11 / 0.34);
  background: rgb(245 158 11 / 0.14);
  color: var(--color-gold-light);
}

@media (max-width: 900px) {
  .why-us-section__inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .why-us-section__stats {
    display: grid;
  }

  .why-card {
    padding: var(--space-4);
  }
}
</style>
