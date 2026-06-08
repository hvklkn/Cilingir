<script setup lang="ts">
import { ArrowUpRight, MapPin, Navigation, Route } from 'lucide-vue-next'
import { siteData } from '~/data/siteData'
</script>

<template>
  <section id="konum" class="location-section section">
    <div class="container location-section__inner">
      <div class="location-section__content">
        <p class="section__eyebrow">Konum</p>
        <h2 class="section__title">Maarif Mahallesi’nde yerel iletişim noktası</h2>
        <p class="section__text">
          Oktar Anahtarcılık’a ulaşmak ve yol tarifi almak için Google Maps bağlantısını kullanabilirsiniz.
        </p>

        <address class="location-section__address">
          <MapPin :size="20" :stroke-width="2.2" />
          <span>{{ siteData.address }}</span>
        </address>

        <a class="btn btn--outline location-section__button" :href="siteData.mapsHref" target="_blank" rel="noopener noreferrer">
          Google Maps’te Aç
          <ArrowUpRight :size="18" :stroke-width="2.2" />
        </a>
      </div>

      <article class="map-card" aria-label="Oktar Anahtarcılık konum kartı">
        <div class="map-card__grid" aria-hidden="true" />
        <div class="map-card__route map-card__route--one" aria-hidden="true" />
        <div class="map-card__route map-card__route--two" aria-hidden="true" />

        <div class="map-card__pin" aria-hidden="true">
          <MapPin :size="30" :stroke-width="2.3" />
        </div>

        <div class="map-card__label">
          <span>Oktar Anahtarcılık</span>
          <strong>Maarif Mahallesi</strong>
          <small>Yahya Hoca Efendi Sitesi çevresi</small>
        </div>

        <div class="map-card__footer">
          <span>
            <Route :size="17" :stroke-width="2.2" />
            Yol tarifi hazır
          </span>
          <a :href="siteData.mapsHref" target="_blank" rel="noopener noreferrer">
            Aç
            <Navigation :size="16" :stroke-width="2.2" />
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.location-section {
  background:
    radial-gradient(circle at 12% 18%, rgb(245 158 11 / 0.08), transparent 32%),
    var(--color-bg);
}

.location-section__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(360px, 1fr);
  gap: clamp(34px, 5vw, 64px);
  align-items: center;
}

.location-section__content {
  max-width: 650px;
}

.location-section__address {
  display: flex;
  gap: var(--space-3);
  margin-top: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: #ffffff;
  padding: var(--space-5);
  color: var(--color-navy-soft);
  font-style: normal;
  font-weight: 700;
  line-height: 1.55;
  box-shadow: var(--shadow-xs);
}

.location-section__address svg {
  flex: 0 0 auto;
  margin-top: 2px;
  color: var(--color-gold-dark);
}

.location-section__button {
  margin-top: var(--space-5);
}

.map-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 430px;
  border: 1px solid rgb(226 232 240 / 0.92);
  border-radius: var(--radius-xl);
  background:
    radial-gradient(circle at 58% 42%, rgb(245 158 11 / 0.16), transparent 34%),
    linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
  padding: var(--space-8);
  box-shadow: 0 22px 62px rgb(15 23 42 / 0.11);
}

.map-card__grid {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-image:
    linear-gradient(rgb(15 23 42 / 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgb(15 23 42 / 0.06) 1px, transparent 1px);
  background-size: 34px 34px;
  mask-image: radial-gradient(circle at 55% 46%, #000 0%, transparent 76%);
}

.map-card__route {
  position: absolute;
  border: 2px solid rgb(217 119 6 / 0.24);
  border-color: transparent transparent rgb(217 119 6 / 0.24) rgb(217 119 6 / 0.24);
  border-radius: 999px;
  pointer-events: none;
}

.map-card__route--one {
  right: 12%;
  bottom: 34%;
  width: 70%;
  height: 46%;
  transform: rotate(-12deg);
}

.map-card__route--two {
  top: 18%;
  left: 8%;
  width: 54%;
  height: 34%;
  transform: rotate(15deg);
}

.map-card__pin {
  position: absolute;
  top: 42%;
  left: 50%;
  display: inline-flex;
  width: 72px;
  height: 72px;
  align-items: center;
  justify-content: center;
  border: 8px solid #ffffff;
  border-radius: var(--radius-md);
  background: var(--color-gold);
  color: #ffffff;
  box-shadow:
    0 20px 48px rgb(217 119 6 / 0.24),
    0 0 0 10px rgb(217 119 6 / 0.1);
  transform: translate(-50%, -50%);
}

.map-card__label {
  position: absolute;
  top: var(--space-8);
  left: var(--space-8);
  right: var(--space-8);
  display: grid;
  gap: 4px;
  border: 1px solid rgb(226 232 240 / 0.9);
  border-radius: var(--radius-md);
  background: rgb(255 255 255 / 0.9);
  padding: var(--space-5);
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(14px);
}

.map-card__label span {
  color: var(--color-gold-dark);
  font-size: 12px;
  font-weight: 850;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.map-card__label strong {
  color: var(--color-navy);
  font-size: 22px;
  line-height: 1.1;
}

.map-card__label small {
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 700;
}

.map-card__footer {
  position: absolute;
  right: var(--space-8);
  bottom: var(--space-8);
  left: var(--space-8);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  border: 1px solid rgb(226 232 240 / 0.9);
  border-radius: var(--radius-md);
  background: rgb(255 255 255 / 0.9);
  padding: var(--space-4);
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(14px);
}

.map-card__footer span,
.map-card__footer a {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-navy-soft);
  font-size: 14px;
  font-weight: 800;
}

.map-card__footer a {
  border-radius: var(--radius-md);
  background: var(--color-navy);
  color: #ffffff;
  padding: 10px 14px;
  transition:
    background-color var(--transition-fast),
    transform var(--transition-fast);
}

.map-card__footer a:hover {
  background: var(--color-navy-soft);
  transform: translateY(-1px);
}

@media (max-width: 900px) {
  .location-section__inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .map-card {
    min-height: 370px;
    border-radius: 22px;
    padding: var(--space-5);
  }

  .map-card__label {
    top: var(--space-5);
    right: var(--space-5);
    left: var(--space-5);
  }

  .map-card__footer {
    right: var(--space-5);
    bottom: var(--space-5);
    left: var(--space-5);
    align-items: stretch;
    flex-direction: column;
  }

  .map-card__footer a {
    justify-content: center;
  }
}
</style>
