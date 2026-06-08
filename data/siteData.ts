export const siteData = {
  businessName: 'Oktar Anahtarcılık',
  ownerName: 'Ömer Oktar',
  phoneDisplay: '0539 245 19 53',
  phoneHref: 'tel:+905392451953',
  whatsappNumber: '905392451953',
  whatsappHref:
    'https://wa.me/905392451953?text=Merhaba%20Oktar%20Anahtarc%C4%B1l%C4%B1k%2C%20hizmet%20almak%20istiyorum.',
  address:
    'Maarif Mahallesi, Yahya Hoca Efendi Sitesi, 92013. Sk, B Blok, Kat 1, No: 1 / No: 78',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Maarif%20Mahallesi%20Yahya%20Hoca%20Efendi%20Sitesi%2092013.%20Sk%20B%20Blok%20Kat%201%20No%201%20No%2078'
} as const

export const services = [
  {
    title: 'Ev Çilingir',
    description:
      'Ev kapısı, daire kapısı ve konut kilit işlemleri için Oktar Anahtarcılık ile iletişime geçebilirsiniz.',
    icon: 'home'
  },
  {
    title: 'Oto Çilingir',
    description: 'Araç kapısı, oto anahtar ve araç kilit ihtiyaçlarınız için hızlı iletişim kurabilirsiniz.',
    icon: 'car'
  },
  {
    title: 'Oto Kilit',
    description: 'Oto kilit sistemleriyle ilgili destek almak için Oktar Anahtarcılık’a ulaşabilirsiniz.',
    icon: 'autoLock'
  },
  {
    title: 'Oto Anahtar',
    description:
      'Araç anahtarı, oto kilit ve oto çilingir ihtiyaçlarınız için Oktar Anahtarcılık ile iletişime geçebilirsiniz.',
    icon: 'key'
  },
  {
    title: 'Kasa Çilingir',
    description: 'Kasa kilidi ve kasa açma ihtiyaçlarınız için bilgi almak üzere iletişime geçebilirsiniz.',
    icon: 'safe'
  },
  {
    title: 'Kapı Açma',
    description: 'Kapıda kaldığınızda kapı açma hizmeti için hızlıca arayabilir veya WhatsApp’tan yazabilirsiniz.',
    icon: 'door'
  },
  {
    title: 'Kilit Değişimi',
    description: 'Ev, iş yeri, dükkan ve farklı alanlar için kilit değişimi desteği alabilirsiniz.',
    icon: 'lock'
  },
  {
    title: 'Yedek Anahtar',
    description: 'Günlük kullanım için yedek anahtar çözümleri hakkında bilgi alabilirsiniz.',
    icon: 'key'
  },
  {
    title: 'İş Yeri Kilit Çözümleri',
    description: 'Ofis, dükkan ve iş yeri kilit ihtiyaçları için iletişime geçebilirsiniz.',
    icon: 'business'
  },
  {
    title: 'Kilit Bakım ve Onarım',
    description: 'Kilit sistemlerinde bakım, kontrol ve onarım için destek alabilirsiniz.',
    icon: 'wrench'
  }
] as const

export const faqItems = [
  {
    question: 'Oktar Anahtarcılık hangi hizmetleri veriyor?',
    answer:
      'Ev çilingir, oto çilingir, oto kilit, oto anahtar, kasa çilingir, kapı açma, kilit değişimi ve yedek anahtar hizmetleri için iletişim sağlayabilirsiniz.'
  },
  {
    question: 'Oto çilingir hizmeti için nasıl iletişime geçebilirim?',
    answer:
      'Oto çilingir, oto kilit ve oto anahtar ihtiyaçlarınız için telefonla arayabilir veya WhatsApp üzerinden mesaj gönderebilirsiniz.'
  },
  {
    question: 'Kasa çilingir hizmeti var mı?',
    answer: 'Kasa çilingir ve kasa kilidi ihtiyaçlarınız için Oktar Anahtarcılık ile iletişime geçebilirsiniz.'
  },
  {
    question: 'Ev çilingir hizmeti veriliyor mu?',
    answer: 'Ev kapısı, daire kapısı ve konut kilit işlemleri için iletişime geçebilirsiniz.'
  },
  {
    question: 'Konum bilgisi nerede?',
    answer:
      'Adres bilgisi site içinde yer almaktadır. Adres müşteri tarafından teyit edildiğinde son haliyle güncellenecektir.'
  }
] as const

export type SiteData = typeof siteData
export type Service = (typeof services)[number]
export type FaqItem = (typeof faqItems)[number]
