<script setup lang="ts">
import { ChevronDown, HelpCircle } from 'lucide-vue-next'
import { faqItems } from '~/data/siteData'
</script>

<template>
  <section id="sss" class="faq-section section surface-band">
    <div class="container faq-section__inner">
      <div class="faq-section__header">
        <p class="section__eyebrow">Sık Sorulan Sorular</p>
        <h2 class="section__title">Sık Sorulan Sorular</h2>
      </div>

      <div class="faq-section__list">
        <details v-for="item in faqItems" :key="item.question" class="faq-item">
          <summary>
            <span class="faq-item__icon" aria-hidden="true">
              <HelpCircle :size="19" :stroke-width="2.2" />
            </span>
            <span>{{ item.question }}</span>
            <ChevronDown class="faq-item__chevron" :size="19" :stroke-width="2.2" aria-hidden="true" />
          </summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq-section {
  background: #ffffff;
}

.faq-section__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.72fr) minmax(360px, 1fr);
  gap: clamp(28px, 5vw, 56px);
  align-items: start;
}

.faq-section__header {
  max-width: 520px;
}

.faq-section__list {
  display: grid;
  gap: var(--space-3);
}

.faq-item {
  border: 1px solid rgb(226 232 240 / 0.95);
  border-radius: var(--radius-md);
  background: rgb(248 250 252 / 0.72);
  box-shadow: var(--shadow-xs);
}

.faq-item summary {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-3);
  min-height: 66px;
  padding: var(--space-4);
  color: var(--color-navy);
  font-size: 15px;
  font-weight: 850;
  line-height: 1.35;
  cursor: pointer;
  list-style: none;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item__icon {
  display: inline-flex;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgb(217 119 6 / 0.16);
  border-radius: var(--radius-sm);
  background: rgb(245 158 11 / 0.06);
  color: var(--color-gold-dark);
}

.faq-item__chevron {
  color: var(--color-muted-light);
  transition: transform var(--transition-fast);
}

.faq-item[open] .faq-item__chevron {
  transform: rotate(180deg);
}

.faq-item p {
  margin: 0;
  border-top: 1px solid rgb(226 232 240 / 0.86);
  padding: 0 var(--space-4) var(--space-4) calc(var(--space-4) + 48px);
  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.7;
}

@media (max-width: 860px) {
  .faq-section__inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .faq-item summary {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .faq-item__icon {
    display: none;
  }

  .faq-item p {
    padding-left: var(--space-4);
  }
}
</style>
