<script setup lang="ts">
import { Car, House, LockKeyhole, MessageCircle, ShieldCheck } from 'lucide-vue-next'
import { siteData } from '~/data/siteData'

const createWhatsappHref = (message: string) => `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(message)}`

const actions = [
  {
    title: 'Ev çilingir hizmeti',
    description: 'Ev kapısı için hızlı destek alın',
    message: 'Merhaba Oktar Anahtarcılık, ev çilingir hizmeti hakkında bilgi almak istiyorum.',
    icon: House
  },
  {
    title: 'Oto çilingir / oto kilit',
    description: 'Araç kilidi için hemen yazın',
    message: 'Merhaba Oktar Anahtarcılık, oto çilingir / oto kilit hizmeti hakkında bilgi almak istiyorum.',
    icon: Car
  },
  {
    title: 'Kasa çilingir',
    description: 'Kasa kilidi için bilgi alın',
    message: 'Merhaba Oktar Anahtarcılık, kasa çilingir hizmeti hakkında bilgi almak istiyorum.',
    icon: ShieldCheck
  },
  {
    title: 'Kilit değişimi',
    description: 'Yeni kilit çözümü isteyin',
    message: 'Merhaba Oktar Anahtarcılık, kilit değişimi hakkında bilgi almak istiyorum.',
    icon: LockKeyhole
  }
] as const
</script>

<template>
  <section class="quick-actions" aria-label="Hızlı WhatsApp aksiyonları">
    <div class="container">
      <div class="quick-actions__grid">
        <a
          v-for="action in actions"
          :key="action.title"
          class="quick-action-card"
          :href="createWhatsappHref(action.message)"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="quick-action-card__icon" aria-hidden="true">
            <component :is="action.icon" :size="20" :stroke-width="2.2" />
          </span>
          <span class="quick-action-card__content">
            <strong>{{ action.title }}</strong>
            <span>{{ action.description }}</span>
          </span>
          <MessageCircle class="quick-action-card__cue" :size="18" :stroke-width="2.2" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quick-actions {
  position: relative;
  z-index: 3;
  margin-top: calc(var(--space-6) * -1);
}

.quick-actions__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-3);
}

.quick-action-card {
  display: grid;
  min-height: 92px;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-3);
  border: 1px solid rgb(226 232 240 / 0.92);
  border-radius: var(--radius-md);
  background: rgb(255 255 255 / 0.96);
  padding: var(--space-4);
  box-shadow: 0 12px 30px rgb(15 23 42 / 0.065);
  backdrop-filter: blur(14px);
  transition:
    transform var(--transition-fast),
    border-color var(--transition-fast),
    box-shadow var(--transition-fast),
    background-color var(--transition-fast);
}

.quick-action-card:hover {
  border-color: rgb(217 119 6 / 0.34);
  background: #ffffff;
  box-shadow: 0 18px 42px rgb(15 23 42 / 0.09);
  transform: translateY(-2px);
}

.quick-action-card__icon {
  display: inline-flex;
  width: 38px;
  height: 38px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgb(217 119 6 / 0.16);
  border-radius: var(--radius-sm);
  background: rgb(245 158 11 / 0.06);
  color: var(--color-gold-dark);
}

.quick-action-card__content {
  display: grid;
  min-width: 0;
  gap: 3px;
}

.quick-action-card strong {
  color: var(--color-navy);
  font-size: 14px;
  font-weight: 850;
  line-height: 1.2;
}

.quick-action-card__content span {
  color: var(--color-muted);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.35;
}

.quick-action-card__cue {
  color: var(--color-muted-light);
  opacity: 0.76;
  transition:
    opacity var(--transition-fast),
    transform var(--transition-fast);
}

.quick-action-card:hover .quick-action-card__cue {
  opacity: 0.92;
  transform: translateX(2px);
}

@media (max-width: 1100px) {
  .quick-actions__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .quick-actions {
    margin-top: 0;
    padding-top: var(--space-4);
  }
}

@media (max-width: 560px) {
  .quick-actions__grid {
    grid-template-columns: 1fr;
  }

  .quick-action-card {
    min-height: 86px;
    padding: var(--space-4);
  }
}
</style>
