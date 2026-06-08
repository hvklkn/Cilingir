<script setup lang="ts">
import { KeyRound, Menu, MessageCircle, PhoneCall, X } from 'lucide-vue-next'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { siteData } from '~/data/siteData'

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navItems = [
  { label: 'Hizmetler', href: '#hizmetler' },
  { label: 'Neden Biz', href: '#neden-biz' },
  { label: 'Konum', href: '#konum' },
  { label: 'İletişim', href: '#iletisim' }
] as const

const closeMenu = () => {
  isMenuOpen.value = false
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const updateScrollState = () => {
  isScrolled.value = window.scrollY > 8
}

onMounted(() => {
  updateScrollState()
  window.addEventListener('scroll', updateScrollState, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState)
})
</script>

<template>
  <header
    class="app-header"
    :class="{
      'app-header--scrolled': isScrolled,
      'app-header--open': isMenuOpen
    }"
  >
    <div class="container app-header__inner">
      <NuxtLink class="app-header__brand" to="/" aria-label="Oktar Anahtarcılık ana sayfa" @click="closeMenu">
        <span class="app-header__logo-badge" aria-hidden="true">
          <KeyRound :size="22" :stroke-width="2.25" />
        </span>
        <span class="app-header__brand-copy">
          <span class="app-header__brand-name">{{ siteData.businessName }}</span>
          <span class="app-header__brand-subtitle">Çilingir & Anahtar Hizmetleri</span>
        </span>
      </NuxtLink>

      <nav class="app-header__nav" aria-label="Ana navigasyon">
        <a v-for="item in navItems" :key="item.href" :href="item.href">{{ item.label }}</a>
      </nav>

      <div class="app-header__actions">
        <a
          class="btn app-header__whatsapp"
          :href="siteData.whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile iletişime geç"
        >
          <MessageCircle :size="17" :stroke-width="2" />
          <span>WhatsApp</span>
        </a>
        <a class="btn btn--primary app-header__call" :href="siteData.phoneHref">
          <PhoneCall :size="17" :stroke-width="2" />
          <span>Hemen Ara</span>
        </a>
      </div>

      <button
        class="app-header__menu-button"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-navigation"
        aria-label="Mobil menüyü aç veya kapat"
        @click="toggleMenu"
      >
        <Menu v-if="!isMenuOpen" :size="22" :stroke-width="2.25" />
        <X v-else :size="22" :stroke-width="2.25" />
      </button>
    </div>

    <div v-show="isMenuOpen" id="mobile-navigation" class="app-header__mobile-panel">
      <div class="container">
        <nav class="app-header__mobile-nav" aria-label="Mobil navigasyon">
          <a v-for="item in navItems" :key="item.href" :href="item.href" @click="closeMenu">
            {{ item.label }}
          </a>
        </nav>
        <div class="app-header__mobile-actions">
          <a
            class="btn app-header__whatsapp"
            :href="siteData.whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
            @click="closeMenu"
          >
            <MessageCircle :size="17" :stroke-width="2" />
            <span>WhatsApp</span>
          </a>
          <a class="btn btn--primary" :href="siteData.phoneHref" @click="closeMenu">
            <PhoneCall :size="17" :stroke-width="2" />
            <span>Hemen Ara</span>
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid rgb(226 232 240 / 0.78);
  background: rgb(255 255 255 / 0.94);
  transition:
    box-shadow var(--transition-base),
    border-color var(--transition-base),
    background-color var(--transition-base),
    backdrop-filter var(--transition-base);
}

.app-header--scrolled,
.app-header--open {
  border-bottom-color: rgb(226 232 240 / 0.95);
  background: rgb(255 255 255 / 0.86);
  box-shadow: 0 12px 34px rgb(15 23 42 / 0.09);
  backdrop-filter: blur(18px);
}

.app-header__inner {
  display: grid;
  min-height: var(--header-height);
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--space-8);
}

.app-header__brand {
  display: inline-flex;
  min-width: 0;
  align-items: center;
  gap: var(--space-3);
  color: var(--color-navy);
}

.app-header__logo-badge {
  display: inline-flex;
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgb(217 119 6 / 0.24);
  border-radius: var(--radius-sm);
  background:
    linear-gradient(145deg, rgb(255 255 255 / 0.92), rgb(245 158 11 / 0.12)),
    #ffffff;
  color: var(--color-gold-dark);
  box-shadow: 0 10px 26px rgb(15 23 42 / 0.08);
}

.app-header__brand-copy {
  display: grid;
  min-width: 0;
  gap: 1px;
}

.app-header__brand-name {
  color: var(--color-navy);
  font-size: 18px;
  font-weight: 850;
  line-height: 1.1;
  white-space: nowrap;
}

.app-header__brand-subtitle {
  color: var(--color-muted);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.25;
  white-space: nowrap;
}

.app-header__nav {
  display: flex;
  justify-content: center;
  gap: 4px;
  color: var(--color-muted);
  font-size: 14px;
  font-weight: 700;
}

.app-header__nav a {
  border-radius: var(--radius-sm);
  padding: 10px 13px;
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast);
}

.app-header__nav a:hover {
  background: rgb(217 119 6 / 0.08);
  color: var(--color-gold-dark);
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.app-header__actions .btn,
.app-header__mobile-actions .btn {
  min-height: 42px;
  padding: 11px 15px;
  font-size: 14px;
}

.app-header__whatsapp {
  border-color: rgb(18 140 126 / 0.2);
  background: rgb(255 255 255 / 0.82);
  color: #115e59;
  box-shadow: var(--shadow-xs);
}

.app-header__whatsapp:hover {
  border-color: rgb(18 140 126 / 0.32);
  background: rgb(18 140 126 / 0.075);
  color: #0f4f49;
  box-shadow: var(--shadow-sm);
}

.app-header__call {
  box-shadow: 0 12px 28px rgb(15 23 42 / 0.12);
}

.app-header__menu-button {
  display: none;
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: #ffffff;
  color: var(--color-navy);
  box-shadow: var(--shadow-xs);
  transition:
    border-color var(--transition-fast),
    box-shadow var(--transition-fast),
    color var(--transition-fast);
}

.app-header__menu-button:hover {
  border-color: rgb(217 119 6 / 0.36);
  color: var(--color-gold-dark);
  box-shadow: var(--shadow-sm);
}

.app-header__mobile-panel {
  display: none;
  max-height: calc(100dvh - 76px);
  overflow: auto;
  border-top: 1px solid var(--color-border);
  background: rgb(255 255 255 / 0.96);
  box-shadow: 0 18px 38px rgb(15 23 42 / 0.08);
  backdrop-filter: blur(18px);
}

.app-header__mobile-nav {
  display: grid;
  gap: 2px;
  padding: var(--space-4) 0 var(--space-3);
}

.app-header__mobile-nav a {
  border-radius: var(--radius-md);
  color: var(--color-navy-soft);
  padding: 12px 4px;
  font-size: 15px;
  font-weight: 750;
}

.app-header__mobile-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
  padding: 0 0 var(--space-5);
}

@media (max-width: 1060px) {
  .app-header__inner {
    gap: var(--space-5);
  }

  .app-header__nav {
    gap: 0;
  }

  .app-header__nav a {
    padding-inline: 10px;
  }
}

@media (max-width: 920px) {
  .app-header__inner {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .app-header__nav,
  .app-header__actions {
    display: none;
  }

  .app-header__menu-button {
    display: inline-flex;
  }

  .app-header__mobile-panel {
    display: block;
  }
}

@media (max-width: 720px) {
  .app-header {
    --header-height: 68px;
  }

  .app-header__logo-badge {
    width: 40px;
    height: 40px;
    flex-basis: 40px;
    border-radius: var(--radius-sm);
  }

  .app-header__brand-name {
    font-size: 16px;
  }

  .app-header__brand-subtitle {
    font-size: 11px;
  }

  .app-header__mobile-actions {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 380px) {
  .app-header__brand-subtitle {
    display: none;
  }
}
</style>
