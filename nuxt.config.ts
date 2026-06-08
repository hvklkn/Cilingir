const title = 'Oktar Anahtarcılık | Çilingir ve Anahtar Hizmetleri'

const description =
  'Oktar Anahtarcılık; kapı açma, kilit değişimi, yedek anahtar ve çilingir hizmetleri için güvenilir iletişim noktasıdır.'

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Locksmith',
  name: 'Oktar Anahtarcılık',
  telephone: '+905392451953',
  employee: {
    '@type': 'Person',
    name: 'Ömer Oktar'
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Maarif Mahallesi, Yahya Hoca Efendi Sitesi, 92013. Sk, B Blok, Kat 1, No: 1 / No: 78',
    addressCountry: 'TR'
  },
  serviceType: 'Locksmith'
}

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  ssr: true,
  css: ['~/assets/css/main.css'],
  typescript: {
    strict: true,
    typeCheck: true
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'tr'
      },
      title,
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
        }
      ],
      meta: [
        {
          name: 'description',
          content: description
        },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1'
        },
        {
          property: 'og:title',
          content: title
        },
        {
          property: 'og:description',
          content:
            'Kapı açma, kilit değişimi, yedek anahtar ve anahtarcılık çözümleri için Oktar Anahtarcılık ile iletişime geçin.'
        },
        {
          property: 'og:type',
          content: 'website'
        },
        {
          property: 'og:locale',
          content: 'tr_TR'
        }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(localBusinessJsonLd)
        }
      ]
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true
    }
  }
})
