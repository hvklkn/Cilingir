import { faqItems, services } from './data/siteData'

const title = 'Oktar Anahtarcılık | Ev, Oto, Kasa Çilingir ve Oto Kilit Hizmeti'

const description =
  'Oktar Anahtarcılık; ev çilingir, oto çilingir, oto kilit, oto anahtar, kasa çilingir, kapı açma, kilit değişimi ve yedek anahtar hizmetleri için güvenilir iletişim noktasıdır.'

const ogDescription =
  'Ev çilingir, oto çilingir, oto kilit, oto anahtar, kasa çilingir, kapı açma, kilit değişimi ve yedek anahtar hizmetleri için Oktar Anahtarcılık ile iletişime geçin.'

// TODO: Gerçek domain kesinleştiğinde Vercel URL'siyle birlikte robots.txt ve sitemap.xml içindeki domaini güncelleyin.
const siteUrl = 'https://oktar-anahtarcilik.vercel.app'

const offerServiceTypes = services.slice(0, 8).map((service) => service.title)
const localBusinessServiceTypes = [...offerServiceTypes, 'Anahtarcılık Hizmetleri']

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Locksmith',
  name: 'Oktar Anahtarcılık',
  description,
  telephone: '+905392451953',
  url: siteUrl,
  founder: {
    '@type': 'Person',
    name: 'Ömer Oktar'
  },
  employee: {
    '@type': 'Person',
    name: 'Ömer Oktar'
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Maarif Mahallesi, Yahya Hoca Efendi Sitesi, 92013. Sk, B Blok, Kat 1, No: 1 / No: 78',
    addressCountry: 'TR'
  },
  areaServed: [
    {
      '@type': 'Place',
      name: 'Maarif Mahallesi'
    },
    {
      '@type': 'Country',
      name: 'Türkiye'
    }
  ],
  serviceType: localBusinessServiceTypes,
  makesOffer: offerServiceTypes.map((serviceType) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: serviceType,
      serviceType
    }
  }))
}

const faqPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer
    }
  }))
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
          rel: 'canonical',
          href: siteUrl
        },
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
          content: ogDescription
        },
        {
          property: 'og:url',
          content: siteUrl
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
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(faqPageJsonLd)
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
