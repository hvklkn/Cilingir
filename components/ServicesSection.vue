<script setup lang="ts">
import {
  Building2,
  Car,
  DoorOpen,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
  Wrench
} from 'lucide-vue-next'
import { siteData } from '~/data/siteData'

const createWhatsappHref = (service: string) =>
  `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(
    `Merhaba Oktar Anahtarcılık, ${service} hakkında bilgi almak istiyorum.`
  )}`

const services = [
  {
    title: 'Kapı Açma',
    description: 'Kapıda kaldığınızda hızlı iletişim kurarak çözüm alabilirsiniz.',
    icon: DoorOpen
  },
  {
    title: 'Kilit Değişimi',
    description: 'Ev, iş yeri ve farklı alanlar için kilit değişimi desteği.',
    icon: LockKeyhole
  },
  {
    title: 'Yedek Anahtar',
    description: 'Günlük kullanım için yedek anahtar çözümleri.',
    icon: KeyRound
  },
  {
    title: 'Oto Anahtar Destek',
    description: 'Araç anahtarıyla ilgili ihtiyaçlarınız için iletişime geçin.',
    icon: Car
  },
  {
    title: 'İş Yeri Kilit Çözümleri',
    description: 'Dükkan, ofis ve iş yerleri için anahtar ve kilit desteği.',
    icon: Building2
  },
  {
    title: 'Kilit Bakım ve Onarım',
    description: 'Kilit sistemlerinde bakım, kontrol ve onarım desteği.',
    icon: Wrench
  }
] as const
</script>

<template>
  <section id="hizmetler" class="services-section section">
    <div class="container">
      <div class="services-section__header">
        <div>
          <p class="section__eyebrow">Hizmetler</p>
          <h2 class="section__title">Anahtar ve kilit ihtiyaçlarınız için profesyonel destek</h2>
        </div>
        <p class="section__text">
          Ev, iş yeri ve günlük kullanım için ihtiyaç duyduğunuz anahtarcılık çözümlerinde
          Oktar Anahtarcılık ile iletişime geçebilirsiniz.
        </p>
      </div>

      <div class="services-section__grid">
        <article v-for="service in services" :key="service.title" class="service-card">
          <div class="service-card__icon" aria-hidden="true">
            <component :is="service.icon" :size="23" :stroke-width="2.15" />
          </div>
          <div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
          </div>
          <a
            class="service-card__link"
            :href="createWhatsappHref(service.title)"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bilgi Al
            <ShieldCheck :size="16" :stroke-width="2.1" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-section {
  background: var(--color-bg);
}

.services-section__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 0.72fr);
  gap: var(--space-6);
  align-items: end;
}

.services-section__header .section__text {
  margin-top: 0;
}

.services-section__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
  margin-top: var(--space-8);
}

.service-card {
  display: grid;
  min-height: 218px;
  align-content: start;
  gap: var(--space-4);
  border: 1px solid rgb(226 232 240 / 0.94);
  border-radius: var(--radius-md);
  background: #ffffff;
  padding: var(--space-5);
  box-shadow: var(--shadow-xs);
  transition:
    transform var(--transition-fast),
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);
}

.service-card:hover {
  border-color: rgb(217 119 6 / 0.38);
  box-shadow: 0 16px 42px rgb(15 23 42 / 0.085);
  transform: translateY(-3px);
}

.service-card__icon {
  display: inline-flex;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgb(226 232 240 / 0.95);
  border-radius: var(--radius-sm);
  background:
    linear-gradient(145deg, #ffffff, rgb(248 250 252 / 0.9)),
    #ffffff;
  color: var(--color-gold-dark);
  box-shadow: var(--shadow-xs);
}

.service-card h3 {
  margin: 0;
  color: var(--color-navy);
  font-size: 18px;
  font-weight: 820;
  line-height: 1.2;
}

.service-card p {
  margin: 10px 0 0;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.56;
}

.service-card__link {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: var(--space-2);
  margin-top: auto;
  color: var(--color-gold-dark);
  font-size: 14px;
  font-weight: 850;
  transition:
    color var(--transition-fast),
    transform var(--transition-fast);
}

.service-card__link:hover {
  color: var(--color-gold);
  transform: translateX(2px);
}

@media (max-width: 980px) {
  .services-section__header {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  .services-section__header .section__text {
    max-width: 760px;
  }

  .services-section__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .services-section__grid {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  .service-card {
    min-height: auto;
    padding: var(--space-5);
  }
}
</style>
