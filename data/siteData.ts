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

export type SiteData = typeof siteData
