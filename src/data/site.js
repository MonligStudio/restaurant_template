/* ------------------------------------------------------------------
   MONLIG Restaurant (ortalama şablon) — site metinleri ve medya.
   Müşteriye uyarlarken: BRAND (menu.js), metinler (aşağıda) ve MEDIA.
   Görseller: Unsplash (ücretsiz lisans), videolar: Mixkit (ücretsiz lisans).
   Kendi Instagram fotoğraflarınızı public/media/ içine koyup aşağıdaki
   adresleri '/media/dosya.jpg' ile değiştirmeniz yeterli.
------------------------------------------------------------------- */

/* Site bir alt klasörde (ör. GitHub Pages: /restaurant_template/) yayınlanabilir:
   sayfa linkleri ve yerel dosyalar bu kök yoluna göre kurulur */
const BASE = import.meta.env.BASE_URL
export const url = (p = '') => BASE + p.replace(/^\//, '')
const asset = (p) => (p.startsWith('/') ? url(p) : p)

const U = (id) => `https://images.unsplash.com/${id}`
/* Mixkit videosu + kapak karesi */
const MK = (id) => ({ src: `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`, poster: `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg` })

/* Görsel yardımcıları: Unsplash CDN'i boyutu ve formatı (AVIF/WebP) otomatik ayarlar */
export const src = (u, w = 1200) => (u.startsWith('http') ? `${u}?auto=format&fit=crop&w=${w}&q=70` : asset(u))
export const srcSet = (u) => (u.startsWith('http') ? [480, 800, 1200, 1800].map((w) => `${src(u, w)} ${w}w`).join(', ') : undefined)

export const MEDIA = {
  heroVideo: 'https://assets.mixkit.co/videos/29050/29050-720.mp4',
  heroPoster: U('photo-1517248135467-4c7edcad34c4'),
  kitchenVideo: 'https://assets.mixkit.co/videos/13258/13258-720.mp4',
  kitchenPoster: U('photo-1600565193348-f74bd3c7ccdf'),
  clips: { venue: {
      // Pexels (ücretsiz lisans) — tam ekran alan için 1080p, geniş/retina ekranda 1440p
      src: 'https://videos.pexels.com/video-files/31631562/13476220_1920_1080_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/31631562/13476221_2560_1440_25fps.mp4',
      poster: asset('/media/venue-poster.jpg'),
    }, fire: MK(45723), wine: MK(41257), oil: MK(52468) },
  steps: [U('photo-1559339352-11d035aa65de'), U('photo-1579631542761-d7c4e913f8d4'), null, U('photo-1627858034922-72a657d6b3c2')],
  cellar: U('photo-1682264933304-1943bfa8df38'),
  about: [U('photo-1559339352-11d035aa65de'), U('photo-1663530761401-15eefb544889'), U('photo-1588182657969-777d766e31ab')],
  categories: {
    meze: U('photo-1579631542761-d7c4e913f8d4'),
    baslangic: U('photo-1414235077428-338989a2e8c0'),
    ates: U('photo-1627947063935-55577ec3c2e1'),
    deniz: U('photo-1676471926534-d5c9771909fa'),
    tatli: U('photo-1627858034922-72a657d6b3c2'),
    icecek: U('photo-1682264933304-1943bfa8df38'),
  },
  dishes: [
    U('photo-1561429684-1ddb421f1654'),
    U('photo-1676471926534-d5c9771909fa'),
    U('photo-1568376794508-ae52c6ab3929'),
    U('photo-1625861910621-e9385ba1d993'),
    U('photo-1414235077428-338989a2e8c0'),
    U('photo-1579631542761-d7c4e913f8d4'),
  ],
  gallery: [
    U('photo-1786209677036-1580ca1b280d'),
    U('photo-1724232550308-ce862f34a5bb'),
    U('photo-1682264933304-1943bfa8df38'),
    U('photo-1551632436-cbf8dd35adfa'),
    U('photo-1565895405140-6b9830a88c19'),
    U('photo-1588182657969-777d766e31ab'),
    U('photo-1627947063935-55577ec3c2e1'),
    U('photo-1559339352-11d035aa65de'),
    U('photo-1561429684-1ddb421f1654'),
    U('photo-1627858034922-72a657d6b3c2'),
    U('photo-1663530761401-15eefb544889'),
    U('photo-1568376794508-ae52c6ab3929'),
  ],
}

/* Hero rengi → sayfa rengi geçişi için tonlar (styles/main.css ile aynı) */
export const TONES = { hero: '#1a120c', page: '#f3eee6' }

const COPY = {
  tr: {
    other: 'EN',
    corners: { menu: 'Menü', reserve: 'Rezervasyon', place: 'Urla · İzmir', hours: 'Sal–Paz 18:00', scroll: 'Kaydır', story: 'Hikâye' },
    heroTag: 'Ateş, toprak ve deniz mutfağı',
    intro: {
      label: 'MONLIG',
      text: 'Mevsime göre menü, ateşe göre tarif. Her tabak, Ege’nin küçük üreticilerinden sofranıza uzanan kısa bir yolculuk.',
    },
    about: {
      label: 'Hakkımızda',
      title: 'Zeytinliklerin arasında, açık ateşin başında.',
      text: 'MONLIG, Urla’nın bağları ve zeytinlikleri arasında taş bir evde başladı. Ekmeğimizi her sabah taş fırında pişiriyor, peynirlerimizi ve turşularımızı kendimiz yapıyor, etimizi ve balığımızı meşe ve zeytin odunu közünde hazırlıyoruz.',
      link: 'Menüyü inceleyin',
      captions: ['Deniz kıyısında salon', 'Şefin dokunuşu', 'Odun ateşi'],
    },
    breakA: { label: 'Salon · Bar', text: 'Akşam ışığında dolan salon, barda ilk kadeh ve mutfaktan gelen ilk tabak.' },
    quoteA: { text: '“Menüyü biz yazmıyoruz; mevsim yazıyor, biz yalnızca dinliyoruz.”', by: 'Ayla Arman', role: 'Kurucu' },
    cellar: {
      label: 'Mahzen',
      title: 'Ege’nin bağlarından 120 etiket',
      text: 'Urla, Bozcaada ve Güney Ege’nin küçük bağlarından seçtiğimiz şaraplar, her tabağa eşlik edecek şekilde sommelierimizin elinden geçer. Tadım menüsüne eşleştirme eklemeyi unutmayın.',
      quote: '“Her şişenin bir bağı, her bağın bir hikâyesi var.”',
      by: 'Selin Kaya · Sommelier',
      link: 'Şarap listesi',
    },
    stats: [
      ['2014', 'Kuruluş'],
      ['30+', 'Yerel üretici'],
      ['120', 'Şarap etiketi'],
      ['12', 'Kişilik şef masası'],
    ],
    groups: { label: 'Menü', title: 'Mutfağımızdan', all: 'Tüm menü', items: 'yemek' },
    featured: { label: 'Öne çıkanlar', title: 'Şefin seçtikleri', all: 'Tümü' },
    band: { label: 'Ateşin başında', quote: '“Ateşin başında acele yoktur. Her şey kendi zamanında pişer.”', by: 'Şef Deniz Arman' },
    steps: {
      label: 'Bir akşam',
      title: 'Sofradan sofraya dört adım',
      items: [
        ['Karşılama', 'Kapıda ev yapımı limonata ya da Urla bağlarından bir kadeh şarap.'],
        ['Mezeler', 'Günün mezeleri, taş fırından sıcak ekşi maya ve zeytinyağı.'],
        ['Ateş', 'Meşe közünde ağır pişen etler, günün avı ve köz sebzeler.'],
        ['Tatlı & Kahve', 'Fırın sütlaç, közde Türk kahvesi ve uzun bir sohbet.'],
      ],
    },
    gallery: { label: 'Instagram', title: 'Sofradan kareler', handle: '@monlig', nav: 'Galeri' },
    contact: {
      label: 'Rezervasyon',
      title: 'Masanızı ayırtın',
      text: 'Akşam yemeği, özel davet ya da şefin masası için bize yazın; kısa sürede dönüş yapalım.',
      hoursTitle: 'Saatler',
      hours: [['Salı – Perşembe', '18:00 – 00:00'], ['Cuma – Cumartesi', '18:00 – 01:00'], ['Pazar', '12:00 – 23:00'], ['Pazartesi', 'Kapalı']],
      addressTitle: 'Adres',
      contactTitle: 'İletişim',
      whatsapp: 'WhatsApp ile yazın',
      form: {
        name: 'Ad Soyad', phone: 'Telefon', date: 'Tarih', time: 'Saat', guests: 'Kişi sayısı', area: 'Alan',
        areas: ['Salon', 'Teras', 'Şefin masası'], note: 'Not (isteğe bağlı)', notePh: 'Doğum günü, alerji, özel istek…',
        send: 'Rezervasyon isteği gönder', hint: 'Onay için sizi 2 saat içinde arıyoruz.',
        sentTitle: 'Teşekkürler!', sent: 'İsteğiniz bize ulaştı; masanızı onaylamak için kısa süre içinde arayacağız.', again: 'Yeni istek',
      },
    },
    footer: {
      rights: 'Tüm hakları saklıdır.', top: 'Başa dön', cta: 'Bir akşam sofrada görüşmek üzere.', follow: 'Bizi takip edin', legal: ['Gizlilik', 'KVKK', 'Çerezler'], gallery: 'Galeri',
      visit: 'Ziyaret', hours: 'Saatler', hoursShort: [['Sal – Cmt', '18:00 – 00:00'], ['Pazar', '12:00 – 23:00']], contact: 'İletişim', follow: 'Takip', pages: 'Sayfalar', story: 'Hikâye',
    },
    menuPage: {
      back: 'Ana sayfa',
      title: 'Menü',
      intro: 'Menümüz her mevsim yerel üreticilerimizle birlikte yeniden yazılır. Fiyatlara KDV dahildir.',
      search: 'Menüde ara…',
      empty: 'Sonuç bulunamadı.',
      tasting: ['Şefin Masası', 'Tadım menüsü · 7 tabak', 2850, 'kişi başı'],
      dish: { open: 'Detayı gör', close: 'Kapat', prev: 'Önceki', next: 'Sonraki', reserve: 'Masa ayırt', note: 'Fotoğraflar temsilidir; sunum mevsime göre değişebilir.' },
    },
  },
  en: {
    other: 'TR',
    corners: { menu: 'Menu', reserve: 'Reserve', place: 'Urla · İzmir', hours: 'Tue–Sun 6pm', scroll: 'Scroll', story: 'Story' },
    heroTag: 'A kitchen of fire, earth and sea',
    intro: {
      label: 'MONLIG',
      text: 'A menu that follows the season, recipes that follow the fire. Every plate is a short journey from small Aegean producers to your table.',
    },
    about: {
      label: 'About',
      title: 'Among the olive groves, beside an open fire.',
      text: 'MONLIG began in a stone house among the vineyards and olive groves of Urla. We bake our bread in a stone oven every morning, make our own cheese and pickles, and cook meat and fish over oak and olive-wood embers.',
      link: 'Explore the menu',
      captions: ['Dining by the sea', "The chef's touch", 'Wood fire'],
    },
    breakA: { label: 'Dining room · Bar', text: 'A room filling up in the evening light, the first glass at the bar and the first plate from the kitchen.' },
    quoteA: { text: '“We don’t write the menu; the season does, we only listen.”', by: 'Ayla Arman', role: 'Founder' },
    cellar: {
      label: 'Cellar',
      title: '120 labels from Aegean vineyards',
      text: 'Wines from the small vineyards of Urla, Bozcaada and the southern Aegean, each chosen by our sommelier to accompany every plate. Don’t forget to add a pairing to the tasting menu.',
      quote: '“Every bottle has a vineyard, every vineyard has a story.”',
      by: 'Selin Kaya · Sommelier',
      link: 'Wine list',
    },
    stats: [
      ['2014', 'Founded'],
      ['30+', 'Local producers'],
      ['120', 'Wine labels'],
      ['12', "Seats at the chef's table"],
    ],
    groups: { label: 'Menu', title: 'From our kitchen', all: 'Full menu', items: 'dishes' },
    featured: { label: 'Highlights', title: "Chef's selection", all: 'All' },
    band: { label: 'By the fire', quote: '“There is no hurry by the fire. Everything cooks in its own time.”', by: 'Chef Deniz Arman' },
    steps: {
      label: 'An evening',
      title: 'Four steps around the table',
      items: [
        ['Welcome', 'House lemonade at the door, or a glass from the Urla vineyards.'],
        ['Meze', "The day's meze, warm sourdough from the stone oven and olive oil."],
        ['Fire', "Slow-cooked meats over oak embers, the day's catch and ember vegetables."],
        ['Dessert & Coffee', 'Baked rice pudding, ember-brewed Turkish coffee and a long conversation.'],
      ],
    },
    gallery: { label: 'Instagram', title: 'Moments from the table', handle: '@monlig', nav: 'Gallery' },
    contact: {
      label: 'Reservations',
      title: 'Book your table',
      text: "Write to us for dinner, a private event or the chef's table; we'll get back to you shortly.",
      hoursTitle: 'Hours',
      hours: [['Tuesday – Thursday', '18:00 – 00:00'], ['Friday – Saturday', '18:00 – 01:00'], ['Sunday', '12:00 – 23:00'], ['Monday', 'Closed']],
      addressTitle: 'Address',
      contactTitle: 'Contact',
      whatsapp: 'Message us on WhatsApp',
      form: {
        name: 'Full name', phone: 'Phone', date: 'Date', time: 'Time', guests: 'Guests', area: 'Seating',
        areas: ['Dining room', 'Terrace', "Chef's table"], note: 'Note (optional)', notePh: 'Birthday, allergies, special requests…',
        send: 'Send booking request', hint: "We'll call you within 2 hours to confirm.",
        sentTitle: 'Thank you!', sent: "Your request has reached us; we'll call you shortly to confirm your table.", again: 'New request',
      },
    },
    footer: {
      rights: 'All rights reserved.', top: 'Back to top', cta: 'See you at the table one evening.', follow: 'Follow us', legal: ['Privacy', 'Data protection', 'Cookies'], gallery: 'Gallery',
      visit: 'Visit', hours: 'Hours', hoursShort: [['Tue – Sat', '18:00 – 00:00'], ['Sunday', '12:00 – 23:00']], contact: 'Contact', follow: 'Follow', pages: 'Pages', story: 'Story',
    },
    menuPage: {
      back: 'Home',
      title: 'Menu',
      intro: 'Our menu is rewritten every season with our local producers. Prices include VAT.',
      search: 'Search the menu…',
      empty: 'No results.',
      tasting: ["Chef's Table", 'Tasting menu · 7 courses', 2850, 'per guest'],
      dish: { open: 'View details', close: 'Close', prev: 'Previous', next: 'Next', reserve: 'Book a table', note: 'Photos are illustrative; plating may change with the season.' },
    },
  },
}

export const getCopy = (lang) => COPY[lang]
