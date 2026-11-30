/* ------------------------------------------------------------------
   MONLIG Restaurant — MENÜ verisi (kategoriler, yemekler, fiyatlar).
   Şablonu yeni bir müşteriye uyarlarken yalnızca bu dosyayı düzenlemek
   yeterlidir: marka adı, metinler, menü, fiyatlar, iletişim bilgileri.
   (TR + EN). Fiyatlar ₺ cinsindendir.
------------------------------------------------------------------- */

export const BRAND = {
  name: 'MONLIG',
  full: 'MONLIG Restaurant',
  phone: '+90 232 000 00 00',
  phoneHref: 'tel:+902320000000',
  email: 'rezervasyon@monlig.com',
  address: 'Zeytinlik Yolu No: 12, Urla · İzmir',
  mapHref: 'https://maps.google.com/?q=Urla+%C4%B0zmir',
  instagram: 'https://instagram.com/',
  whatsapp: 'https://wa.me/902320000000',
  facebook: 'https://facebook.com/',
  tiktok: 'https://tiktok.com/',
  youtube: 'https://youtube.com/',
  currency: '₺',
}

/* Menü etiketleri (diyet / öne çıkan) */
const TAGS = {
  tr: { v: 'Vejetaryen', vg: 'Vegan', gf: 'Glutensiz', hot: 'Acı', chef: 'Şefin önerisi' },
  en: { v: 'Vegetarian', vg: 'Vegan', gf: 'Gluten-free', hot: 'Spicy', chef: "Chef's pick" },
}

/* Menü: kategori id'leri sabit; kartlar ve linkler bu id'lere bağlanır.
   img: ürün fotoğrafı (Unsplash id'si ya da '/media/dosya.jpg') */
export const MENU = [
  {
    id: 'meze',
    tr: { title: 'Mezeler', note: 'Her sabah zeytinyağıyla hazırlanır' },
    en: { title: 'Meze', note: 'Prepared every morning in olive oil' },
    items: [
      { price: 240, tags: ['v', 'gf'], img: 'photo-1677889173788-57b871df7b8a', tr: ['Közlenmiş Patlıcan', 'Odun közünde patlıcan, süzme yoğurt, kavrulmuş ceviz'], en: ['Fire-roasted Aubergine', 'Ember-roasted aubergine, strained yoghurt, toasted walnut'] },
      { price: 260, tags: ['vg', 'gf', 'chef'], img: 'photo-1615421461965-64d52bc8399f', tr: ['Urla Enginarı', 'Zeytinyağlı enginar kalbi, bakla, taze dereotu'], en: ['Urla Artichoke', 'Olive-oil artichoke heart, broad beans, fresh dill'] },
      { price: 220, tags: ['v', 'hot'], img: 'photo-1786918467351-6a6f33ed97f5', tr: ['Ezme & Lavaş', 'El doğraması acı ezme, nar ekşisi, taş fırın lavaş'], en: ['Ezme & Lavash', 'Hand-chopped spicy ezme, pomegranate molasses, stone-oven lavash'] },
      { price: 290, tags: ['gf'], img: 'photo-1782174177283-a9cd1747335e', tr: ['Levrek Marine', 'İnce dilim levrek, turunç, kapari, deniz börülcesi'], en: ['Cured Sea Bass', 'Thin-sliced sea bass, bitter orange, capers, samphire'] },
      { price: 210, tags: ['vg', 'gf'], img: 'photo-1637949385162-e416fb15b2ce', tr: ['Fava', 'Kuru bakla püresi, kırmızı soğan, zeytinyağı'], en: ['Fava', 'Dried broad bean purée, red onion, olive oil'] },
      { price: 250, tags: ['v'], img: 'photo-1697126248475-a537cc5cce28', tr: ['Girit Ezmesi', 'Beyaz peynir, ceviz, fesleğen, kızarmış ekşi maya'], en: ['Cretan Spread', 'White cheese, walnut, basil, toasted sourdough'] },
    ],
  },
  {
    id: 'baslangic',
    tr: { title: 'Başlangıçlar', note: 'Ilık ve paylaşmalık' },
    en: { title: 'Starters', note: 'Warm and made for sharing' },
    items: [
      { price: 280, tags: ['v'], img: 'photo-1744216834419-ff047cdea206', tr: ['Ekşi Maya Ekmek', 'Taş fırından, çırpılmış tereyağı ve kekik tuzu'], en: ['Sourdough Bread', 'From the stone oven, whipped butter and thyme salt'] },
      { price: 320, tags: ['gf'], img: 'photo-1476718406336-bb5a9690ee2a', tr: ['Tarhana Çorbası', 'Ev yapımı tarhana, közlenmiş biber yağı'], en: ['Tarhana Soup', 'House-made tarhana, roasted pepper oil'] },
      { price: 390, tags: ['chef'], img: 'photo-1777891258085-98042f654b25', tr: ['Kuzu Mantı', 'Elde açılmış mantı, yanık tereyağı, sumaklı yoğurt'], en: ['Lamb Manti', 'Hand-rolled dumplings, brown butter, sumac yoghurt'] },
      { price: 360, tags: ['v'], img: 'photo-1791763259247-b8df2baa2f44', tr: ['Kabak Çiçeği Dolması', 'Lor peyniri, nane, limon kabuğu'], en: ['Stuffed Courgette Flowers', 'Curd cheese, mint, lemon zest'] },
      { price: 410, tags: ['hot'], img: 'photo-1535980156496-87fc2cfcb832', tr: ['Ahtapot Közü', 'Odun ateşinde ahtapot, acı biber, patates'], en: ['Charred Octopus', 'Wood-fired octopus, chilli, crushed potato'] },
    ],
  },
  {
    id: 'ates',
    tr: { title: 'Odun Ateşinden', note: 'Meşe ve zeytin odunu ateşinde pişer' },
    en: { title: 'From the Wood Fire', note: 'Cooked over oak and olive wood' },
    items: [
      { price: 890, tags: ['gf', 'chef'], img: 'photo-1773417325310-cc9c9bef75e7', tr: ['Kuzu İncik', '12 saat ağır ateş, köz patlıcan beğendi'], en: ['Lamb Shank', '12-hour slow fire, smoked aubergine béğendi'] },
      { price: 760, tags: ['gf', 'hot'], img: 'photo-1603360946369-dc9bb6258143', tr: ['Adana Ocakbaşı', 'Zırh kıyması, közlenmiş domates, sumaklı soğan'], en: ['Adana Kebab', 'Knife-minced lamb, charred tomato, sumac onion'] },
      { price: 1450, tags: ['gf'], img: 'photo-1588168333986-5078d3ae3976', tr: ['Dana Antrikot (400 g)', '30 gün kuru dinlendirilmiş, deniz tuzu, chimichurri'], en: ['Rib-eye (400 g)', '30-day dry-aged, sea salt, chimichurri'] },
      { price: 640, tags: [], img: 'photo-1598515214211-89d3c73ae83b', tr: ['Köz Tavuk', 'Yoğurtlu marine, közde mısır, tereyağlı pilav'], en: ['Ember Chicken', 'Yoghurt marinade, ember corn, butter pilaf'] },
      { price: 480, tags: ['vg', 'gf'], img: 'photo-1625944227313-4f7f68e6b3fa', tr: ['Köz Sebze Tabağı', 'Mevsim sebzeleri, tahin, nar, taze kekik'], en: ['Ember Vegetables', 'Seasonal vegetables, tahini, pomegranate, thyme'] },
    ],
  },
  {
    id: 'deniz',
    tr: { title: 'Denizden', note: 'Günün avı — sabah Urla iskelesinden' },
    en: { title: 'From the Sea', note: "Today's catch — from Urla pier at dawn" },
    items: [
      { price: 980, tags: ['gf', 'chef'], img: 'photo-1665401015549-712c0dc5ef85', tr: ['Tuzda Levrek', 'Deniz tuzunda bütün levrek, rezene salatası'], en: ['Salt-baked Sea Bass', 'Whole sea bass in sea salt, fennel salad'] },
      { price: 720, tags: ['gf', 'hot'], img: 'photo-1762631882900-e3174bada2ed', tr: ['Karides Güveç', 'Tereyağı, sarımsak, pul biber, kaşar'], en: ['Prawn Casserole', 'Butter, garlic, chilli flakes, kashar'] },
      { price: 840, tags: ['gf'], img: 'photo-1641474551284-a897070e227e', tr: ['Izgara Çipura', 'Limon, kapari, zeytinyağlı roka'], en: ['Grilled Sea Bream', 'Lemon, capers, rocket in olive oil'] },
      { price: 690, tags: [], img: 'photo-1763467940825-d067fb3baf22', tr: ['Kalamar Tava', 'Çıtır kalamar, tarator sos'], en: ['Fried Calamari', 'Crisp calamari, tarator sauce'] },
    ],
  },
  {
    id: 'tatli',
    tr: { title: 'Tatlılar', note: 'Taş fırının son ateşinde' },
    en: { title: 'Desserts', note: 'In the last heat of the stone oven' },
    items: [
      { price: 340, tags: ['v', 'chef'], img: 'photo-1515544645059-de313dd20a58', tr: ['Fırın Sütlaç', 'Manda sütü, yanık üst, tarçın'], en: ['Baked Rice Pudding', 'Buffalo milk, burnt top, cinnamon'] },
      { price: 380, tags: ['v'], img: 'photo-1761828122856-8703baac8e86', tr: ['Fıstıklı Baklava', '40 kat el açması, Antep fıstığı, kaymak'], en: ['Pistachio Baklava', '40 hand-rolled layers, pistachio, clotted cream'] },
      { price: 320, tags: ['v', 'gf'], img: 'photo-1570299792061-8b78ae15915f', tr: ['Kabak Tatlısı', 'Tahin, ceviz, kaymak'], en: ['Candied Pumpkin', 'Tahini, walnut, clotted cream'] },
      { price: 360, tags: ['vg', 'gf'], img: 'photo-1633972767433-7e31be8575e7', tr: ['İncir & Zeytinyağı', 'Közlenmiş incir, zeytinyağlı dondurma, bal'], en: ['Fig & Olive Oil', 'Roasted fig, olive-oil ice cream, honey'] },
    ],
  },
  {
    id: 'icecek',
    tr: { title: 'Mahzen & İçecekler', note: "Ege bağlarından 120'den fazla etiket" },
    en: { title: 'Cellar & Drinks', note: 'Over 120 labels from Aegean vineyards' },
    items: [
      { price: 420, tags: ['vg', 'gf', 'chef'], img: 'photo-1553361371-9b22f78e8b1d', tr: ['Urla Bağları (kadeh)', 'Bornova Misketi, Boğazkere veya Urla Karası'], en: ['Urla Vineyards (glass)', 'Bornova Muscat, Boğazkere or Urla Karası'] },
      { price: 2400, tags: ['vg', 'gf'], img: 'photo-1732825365885-a124782f7abf', tr: ['Mahzen Seçkisi (şişe)', 'Sommelier önerisiyle haftalık seçki'], en: ["Cellar Selection (bottle)", "Weekly selection by our sommelier"] },
      { price: 360, tags: ['vg'], img: 'photo-1723691802793-25290c8dfa94', tr: ['Ateş Kokteyli', 'Tütsülenmiş rakı, incir, kekik'], en: ['Fire Cocktail', 'Smoked raki, fig, thyme'] },
      { price: 180, tags: ['vg', 'gf'], img: 'photo-1653542772393-71ffa417b1c4', tr: ['Ev Yapımı Limonata', 'Taze nane, karabiber'], en: ['House Lemonade', 'Fresh mint, black pepper'] },
      { price: 140, tags: ['vg', 'gf'], img: 'photo-1774529233247-d3f34ed11994', tr: ['Közde Türk Kahvesi', 'Bakır cezvede, közde pişer'], en: ['Ember Turkish Coffee', 'In a copper pot, brewed on embers'] },
    ],
  },
]

export function getLang() {
  const q = new URLSearchParams(location.search).get('lang')
  const l = q || localStorage.getItem('monlig-lang') || 'tr'
  return l === 'en' ? 'en' : 'tr'
}

export function setLang(l) {
  localStorage.setItem('monlig-lang', l)
  const u = new URL(location.href)
  u.searchParams.delete('lang')
  location.href = u.toString()
}

export function getMenu(lang) {
  return MENU.map((cat) => ({
    id: cat.id,
    ...cat[lang],
    items: cat.items.map((it, i) => ({ key: `${cat.id}-${i}`, price: it.price, tags: it.tags, img: it.img && (it.img.startsWith('/') ? it.img : `https://images.unsplash.com/${it.img}`), name: it[lang][0], desc: it[lang][1] })),
  }))
}
export const getTags = (lang) => TAGS[lang]

export function formatPrice(n, lang) {
  return `${n.toLocaleString(lang === 'en' ? 'en-GB' : 'tr-TR')} ₺`
}
