<script setup lang="ts">
import { CheckCircle2, Clock3, KeyRound, MapPin, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-vue-next'
import { siteData } from '~/data/siteData'

const services = ['Ev çilingir', 'Oto çilingir', 'Kasa çilingir'] as const
</script>

<template>
  <section class="hero-section">
    <div class="hero-section__grid-pattern" aria-hidden="true" />
    <div class="container hero-section__inner">
      <div class="hero-section__content">
        <span class="hero-section__badge">
          <ShieldCheck :size="16" :stroke-width="2.2" />
          Güvenilir Yerel Anahtarcı
        </span>

        <h1>
          Ev, Oto ve Kasa Çilingir Hizmetlerinde
          <span>Güvenilir Destek</span>
        </h1>

        <p class="hero-section__description">
          Oktar Anahtarcılık; ev çilingir, oto çilingir, oto kilit, oto anahtar, kasa çilingir,
          kapı açma, kilit değişimi ve yedek anahtar hizmetlerinde hızlı iletişim kurabileceğiniz yerel işletmedir.
        </p>

        <div class="hero-section__actions">
          <a class="btn btn--primary hero-section__call" :href="siteData.phoneHref">
            <PhoneCall :size="18" :stroke-width="2.2" />
            Hemen Ara
          </a>
          <a
            class="btn hero-section__whatsapp"
            :href="siteData.whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle :size="18" :stroke-width="2.2" />
            WhatsApp’tan Yaz
          </a>
        </div>

        <div class="hero-section__trust-line" aria-label="Güven bilgileri">
          <span>Doğrudan Ömer Oktar</span>
          <span>Net bilgilendirme</span>
          <span>Temiz işçilik</span>
        </div>
      </div>

      <div class="hero-section__visual" aria-label="Acil destek iletişim kartı">
        <div class="hero-section__glow" aria-hidden="true" />
        <article class="hero-card">
          <div class="hero-card__top">
            <span class="hero-card__label">
              <span class="hero-card__label-dot" aria-hidden="true" />
              Acil destek
            </span>
            <span class="hero-card__status">
              <Clock3 :size="15" :stroke-width="2.2" />
              Hızlı iletişim
            </span>
            <span class="hero-card__icon" aria-hidden="true">
              <KeyRound :size="21" :stroke-width="2.2" />
            </span>
          </div>

          <a class="hero-card__phone" :href="siteData.phoneHref">{{ siteData.phoneDisplay }}</a>
          <p class="hero-card__description">Ev, oto, kasa, kapı ve kilit işlemleri için hızlı iletişim.</p>

          <div class="hero-card__services" aria-label="Mini hizmet listesi">
            <span v-for="service in services" :key="service">
              <CheckCircle2 :size="16" :stroke-width="2.2" />
              {{ service }}
            </span>
          </div>

          <div class="hero-card__location">
            <MapPin :size="17" :stroke-width="2.2" />
            <span>Konum: Maarif Mahallesi</span>
          </div>

          <a class="hero-card__cta" :href="siteData.phoneHref">
            <PhoneCall :size="17" :stroke-width="2.2" />
            Hemen ara
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(58px, 7vw, 82px) 0 clamp(50px, 6vw, 72px);
  background:
    radial-gradient(circle at 16% 12%, rgb(217 119 6 / 0.08), transparent 30%),
    radial-gradient(circle at 84% 28%, rgb(15 23 42 / 0.055), transparent 28%),
    linear-gradient(180deg, #ffffff 0%, var(--color-bg) 100%);
}

.hero-section__grid-pattern {
  position: absolute;
  inset: 0;
  z-index: -2;
  opacity: 0.38;
  background-image:
    linear-gradient(rgb(15 23 42 / 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgb(15 23 42 / 0.045) 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 72%, transparent 100%);
}

.hero-section__inner {
  display: grid;
  min-height: clamp(500px, 58vh, 620px);
  grid-template-columns: minmax(0, 1fr) minmax(370px, 0.78fr);
  align-items: center;
  gap: clamp(40px, 5vw, 68px);
}

.hero-section__content {
  max-width: 650px;
}

.hero-section__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  border: 1px solid rgb(217 119 6 / 0.16);
  border-radius: var(--radius-sm);
  background: rgb(255 255 255 / 0.82);
  color: var(--color-gold-dark);
  padding: 8px 11px;
  font-size: 12px;
  font-weight: 820;
  line-height: 1;
  box-shadow: var(--shadow-xs);
  backdrop-filter: blur(10px);
}

.hero-section h1 {
  max-width: 620px;
  margin: var(--space-5) 0 0;
  color: var(--color-navy);
  font-size: clamp(38px, 5vw, 58px);
  font-weight: 840;
  letter-spacing: 0;
  line-height: 1.04;
}

.hero-section h1 span {
  color: var(--color-navy);
  box-shadow: inset 0 -0.18em 0 rgb(217 119 6 / 0.18);
}

.hero-section__description {
  max-width: 590px;
  margin: var(--space-5) 0 0;
  color: var(--color-muted);
  font-size: clamp(16px, 1.4vw, 18px);
  line-height: 1.68;
}

.hero-section__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.hero-section__actions .btn {
  min-height: 52px;
  padding: 15px 20px;
}

.hero-section__call {
  min-width: 156px;
}

.hero-section__whatsapp {
  border-color: rgb(18 140 126 / 0.2);
  background: rgb(255 255 255 / 0.86);
  color: #115e59;
  box-shadow: var(--shadow-xs);
}

.hero-section__whatsapp:hover {
  border-color: rgb(18 140 126 / 0.32);
  background: rgb(18 140 126 / 0.075);
  color: #0f4f49;
  box-shadow: var(--shadow-sm);
}

.hero-section__trust-line {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: var(--space-5) 0 0;
}

.hero-section__trust-line span {
  border: 1px solid rgb(226 232 240 / 0.9);
  border-radius: var(--radius-sm);
  background: rgb(255 255 255 / 0.72);
  color: var(--color-navy-soft);
  padding: 8px 10px;
  font-size: 13px;
  font-weight: 760;
  box-shadow: var(--shadow-xs);
}

.hero-section__visual {
  position: relative;
  display: grid;
  align-items: center;
  justify-items: center;
  min-height: 400px;
}

.hero-section__glow {
  position: absolute;
  width: min(78%, 360px);
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(circle at 45% 42%, rgb(217 119 6 / 0.2), transparent 58%),
    radial-gradient(circle at 62% 70%, rgb(15 23 42 / 0.09), transparent 58%);
  filter: blur(14px);
  transform: translate(14px, -8px);
  z-index: -1;
}

.hero-card {
  position: relative;
  width: min(100%, 405px);
  overflow: hidden;
  border: 1px solid rgb(226 232 240 / 0.92);
  border-radius: var(--radius-xl);
  background:
    linear-gradient(180deg, rgb(255 255 255 / 0.98), rgb(255 255 255 / 0.92)),
    var(--color-surface);
  padding: clamp(22px, 2.4vw, 28px);
  box-shadow:
    0 28px 72px rgb(15 23 42 / 0.13),
    inset 0 1px 0 rgb(255 255 255 / 0.92);
  backdrop-filter: blur(18px);
}

.hero-card::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(rgb(15 23 42 / 0.032) 1px, transparent 1px),
    linear-gradient(90deg, rgb(15 23 42 / 0.032) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: linear-gradient(135deg, #000 0%, transparent 68%);
}

.hero-card > * {
  position: relative;
}

.hero-card__top {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.hero-card__label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid rgb(217 119 6 / 0.18);
  border-radius: var(--radius-sm);
  background: rgb(245 158 11 / 0.065);
  color: var(--color-gold-dark);
  padding: 8px 11px;
  font-size: 12px;
  font-weight: 850;
  line-height: 1;
  text-transform: uppercase;
}

.hero-card__label-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-gold);
  box-shadow: 0 0 0 5px rgb(217 119 6 / 0.1);
}

.hero-card__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
  color: var(--color-muted);
  font-size: 12px;
  font-weight: 760;
}

.hero-card__icon {
  display: inline-flex;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgb(226 232 240 / 0.9);
  border-radius: var(--radius-sm);
  background: #ffffff;
  color: var(--color-navy);
  box-shadow: var(--shadow-xs);
}

.hero-card__phone {
  display: inline-block;
  margin-top: var(--space-6);
  color: var(--color-navy);
  font-size: clamp(29px, 3vw, 36px);
  font-weight: 850;
  letter-spacing: 0;
  line-height: 1;
}

.hero-card__description {
  max-width: 300px;
  margin: var(--space-3) 0 0;
  color: var(--color-muted);
  font-size: 15px;
  line-height: 1.6;
}

.hero-card__services {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-2);
  margin-top: var(--space-5);
}

.hero-card__services span {
  display: grid;
  justify-items: center;
  gap: 6px;
  border: 1px solid rgb(226 232 240 / 0.88);
  border-radius: var(--radius-sm);
  background: rgb(248 250 252 / 0.78);
  color: var(--color-navy-soft);
  padding: 10px 8px;
  font-size: 12px;
  font-weight: 780;
  line-height: 1.2;
  text-align: center;
}

.hero-card__services svg {
  color: var(--color-gold-dark);
}

.hero-card__location {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-5);
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-4);
  color: var(--color-muted);
  font-size: 14px;
  font-weight: 720;
}

.hero-card__location svg {
  color: var(--color-gold-dark);
}

.hero-card__cta {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  margin-top: var(--space-4);
  border-radius: var(--radius-md);
  background:
    linear-gradient(180deg, var(--color-gold-light), var(--color-gold));
  color: #ffffff;
  padding: 12px 17px;
  font-size: 14px;
  font-weight: 850;
  line-height: 1;
  box-shadow: 0 14px 30px rgb(217 119 6 / 0.14);
  transition:
    transform var(--transition-fast),
    background-color var(--transition-fast),
    box-shadow var(--transition-fast);
}

.hero-card__cta:hover {
  background: var(--color-gold-dark);
  box-shadow: var(--shadow-gold);
  transform: translateY(-1px);
}

@media (max-width: 980px) {
  .hero-section__inner {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero-section__visual {
    min-height: auto;
    justify-items: start;
  }

  .hero-card {
    width: min(100%, 540px);
  }
}

@media (max-width: 720px) {
  .hero-section {
    padding: 38px 0 44px;
  }

  .hero-section__inner {
    gap: var(--space-8);
  }

  .hero-section h1 {
    font-size: clamp(34px, 9vw, 44px);
  }

  .hero-section__description {
    font-size: 16px;
  }

  .hero-section__actions {
    margin-top: var(--space-6);
  }

  .hero-section__actions .btn {
    width: 100%;
    min-height: 52px;
  }

  .hero-section__trust-line {
    display: grid;
  }
}

@media (max-width: 420px) {
  .hero-card__phone {
    font-size: 28px;
  }

  .hero-card__services {
    grid-template-columns: 1fr;
  }

  .hero-card__status {
    display: none;
  }
}
</style>
