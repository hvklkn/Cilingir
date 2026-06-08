<script setup lang="ts">
import { MapPin, MessageCircle, PhoneCall, Send, UserRound } from 'lucide-vue-next'
import { ref } from 'vue'
import { siteData } from '~/data/siteData'

const name = ref('')
const phone = ref('')
const selectedService = ref('')
const message = ref('')

const serviceOptions = [
  'Kapı Açma',
  'Kilit Değişimi',
  'Yedek Anahtar',
  'Oto Anahtar Destek',
  'İş Yeri Kilit Çözümleri',
  'Kilit Bakım ve Onarım'
] as const

const contactCards = [
  {
    label: 'Telefon',
    value: siteData.phoneDisplay,
    href: siteData.phoneHref,
    icon: PhoneCall,
    external: false
  },
  {
    label: 'WhatsApp',
    value: 'WhatsApp’tan yaz',
    href: siteData.whatsappHref,
    icon: MessageCircle,
    external: true
  },
  {
    label: 'Yetkili',
    value: siteData.ownerName,
    href: '',
    icon: UserRound,
    external: false
  },
  {
    label: 'Adres',
    value: siteData.address,
    href: '',
    icon: MapPin,
    external: false
  }
] as const

const submitWhatsappForm = () => {
  const lines = [
    'Merhaba Oktar Anahtarcılık, hizmet almak istiyorum.',
    '',
    `Ad Soyad: ${name.value}`,
    `Telefon: ${phone.value}`,
    `Hizmet: ${selectedService.value}`,
    `Mesaj: ${message.value}`
  ]

  const href = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
  window.open(href, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section id="iletisim" class="contact-section section surface-band">
    <div class="container contact-section__inner">
      <div class="contact-section__content">
        <p class="section__eyebrow">İletişim</p>
        <h2 class="section__title">İletişime geçin</h2>
        <p class="section__text">
          Kapı, kilit ve anahtar ihtiyaçlarınız için Oktar Anahtarcılık ile hızlıca iletişim kurabilirsiniz.
        </p>

        <div class="contact-section__cards">
          <article v-for="card in contactCards" :key="card.label" class="contact-card">
            <span class="contact-card__icon" aria-hidden="true">
              <component :is="card.icon" :size="20" :stroke-width="2.2" />
            </span>
            <div>
              <span>{{ card.label }}</span>
              <a
                v-if="card.href"
                :href="card.href"
                :target="card.external ? '_blank' : undefined"
                :rel="card.external ? 'noopener noreferrer' : undefined"
              >
                {{ card.value }}
              </a>
              <strong v-else>{{ card.value }}</strong>
            </div>
          </article>
        </div>
      </div>

      <form class="contact-form" @submit.prevent="submitWhatsappForm">
        <div class="contact-form__header">
          <span class="contact-form__icon" aria-hidden="true">
            <MessageCircle :size="22" :stroke-width="2.2" />
          </span>
          <div>
            <h3>WhatsApp formu</h3>
            <p>Bilgilerinizi yazın, mesajınız WhatsApp’a hazır şekilde açılsın.</p>
          </div>
        </div>

        <label>
          <span>Ad Soyad</span>
          <input v-model="name" type="text" name="name" autocomplete="name" required placeholder="Adınızı yazın" />
        </label>

        <label>
          <span>Telefon</span>
          <input v-model="phone" type="tel" name="phone" autocomplete="tel" required placeholder="Telefon numaranız" />
        </label>

        <label>
          <span>Hizmet seçimi</span>
          <select v-model="selectedService" name="service" required>
            <option value="" disabled>Hizmet seçin</option>
            <option v-for="option in serviceOptions" :key="option" :value="option">{{ option }}</option>
          </select>
        </label>

        <label>
          <span>Mesaj</span>
          <textarea
            v-model="message"
            name="message"
            rows="4"
            required
            placeholder="Kısaca durumunuzu anlatın"
          />
        </label>

        <button class="btn contact-form__button" type="submit">
          <Send :size="18" :stroke-width="2.2" />
          WhatsApp’a Gönder
        </button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  overflow: hidden;
}

.contact-section__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(360px, 1fr);
  gap: clamp(34px, 5vw, 64px);
  align-items: start;
}

.contact-section__content {
  max-width: 650px;
}

.contact-section__cards {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.contact-card {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-3);
  align-items: start;
  border: 1px solid rgb(226 232 240 / 0.95);
  border-radius: var(--radius-md);
  background: #ffffff;
  padding: var(--space-4);
  box-shadow: var(--shadow-xs);
}

.contact-card__icon {
  display: inline-flex;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgb(217 119 6 / 0.16);
  border-radius: var(--radius-sm);
  background: rgb(245 158 11 / 0.06);
  color: var(--color-gold-dark);
}

.contact-card span:not(.contact-card__icon) {
  display: block;
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 800;
}

.contact-card a,
.contact-card strong {
  display: inline-block;
  margin-top: 3px;
  color: var(--color-navy);
  font-size: 14px;
  font-weight: 850;
  line-height: 1.45;
}

.contact-card a:hover {
  color: var(--color-gold-dark);
}

.contact-form {
  border: 1px solid rgb(226 232 240 / 0.95);
  border-radius: var(--radius-xl);
  background:
    radial-gradient(circle at 92% 8%, rgb(245 158 11 / 0.12), transparent 30%),
    #ffffff;
  padding: clamp(22px, 3vw, 32px);
  box-shadow: 0 24px 70px rgb(15 23 42 / 0.11);
}

.contact-form__header {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-3);
  align-items: center;
  margin-bottom: var(--space-6);
}

.contact-form__icon {
  display: inline-flex;
  width: 46px;
  height: 46px;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  background: rgb(18 140 126 / 0.08);
  color: #115e59;
}

.contact-form h3 {
  margin: 0;
  color: var(--color-navy);
  font-size: 20px;
  line-height: 1.15;
}

.contact-form p {
  margin: 5px 0 0;
  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.45;
}

.contact-form label {
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

.contact-form label span {
  color: var(--color-navy-soft);
  font-size: 13px;
  font-weight: 850;
}

.contact-form input,
.contact-form select,
.contact-form textarea {
  width: 100%;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: #ffffff;
  color: var(--color-navy);
  padding: 14px 15px;
  outline: none;
  transition:
    border-color var(--transition-fast),
    box-shadow var(--transition-fast);
}

.contact-form textarea {
  min-height: 126px;
  resize: vertical;
}

.contact-form input:focus,
.contact-form select:focus,
.contact-form textarea:focus {
  border-color: rgb(217 119 6 / 0.48);
  box-shadow: 0 0 0 4px rgb(245 158 11 / 0.12);
}

.contact-form__button {
  width: 100%;
  margin-top: var(--space-5);
  background: var(--color-navy);
  color: #ffffff;
  box-shadow: 0 16px 36px rgb(15 23 42 / 0.14);
}

.contact-form__button:hover {
  background: var(--color-navy-soft);
}

@media (max-width: 900px) {
  .contact-section__inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .contact-card,
  .contact-form {
    border-radius: var(--radius-xl);
  }
}
</style>
