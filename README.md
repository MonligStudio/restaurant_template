# MONLIG Restaurant — Ortalama (standart) şablon

Herkese verilebilecek, sade ve hızlı restoran sitesi + menü sayfası.

```bash
npm install
npm run dev      # http://localhost:5175
npm run build
```

## Yapı

- **Hero:** tam ekran video, ortada Cinzel (OFL lisanslı lüks serif) marka adı, köşelerde küçük butonlar (Menü, Hikâye, dil, Rezervasyon, adres/saat, kaydır).
  Aşağı kaydırınca sayfa rengi perde iner; marka harfleri delik kalır ve video harflerin içinden oynamaya devam eder (SVG mask).
- **Kurumsal akış (tek renk zemin, kutu yok):** büyük tanıtım metni (kelime kelime aydınlanır) → tam genişlik zeytin videosu → Hakkımızda (sol metin, sağda boşlukta süzülen,
  üst üste binen 3B görseller; imleçle hafifçe döner) → rakamlar (içinde fotoğraf/video geçen editoryal cümle, sayılar sayarak artar) → menü grupları (satır liste, imleci izleyen görsel) →
  kurucu alıntısı → şefin seçtikleri (masaüstünde tam ekran, yatay kayan şerit) → video bandı (ortada küçük kart olarak başlar, kaydırdıkça tam ekrana büyür) →
  "bir akşam" 4 adım (fotoğraf ve ateş videosuyla) → mahzen (şarap videosu + sommelier alıntısı) → geniş Instagram galerisi (sütunlar farklı hızda kayar; üzerine gelince öne çıkar, tıklayınca büyüyen lightbox,
  ←/→ ve Esc ile gezinme) → tam ekran rezervasyon (tarih/saat, kişi ve alan seçimi, not) → alttan açılan tam ekran koyu footer.
- **`/menu/`:** sticky kategori sekmeleri (mobilde hap butonlar, etkin olan hep görünür), arama, etiket açıklaması, her kategoride
  parallax görsel + fiyat listesi, tadım menüsü; mobilde altta sabit "Rezervasyon" butonu.
  Her üründe küçük (tembel yüklenen) fotoğraf; ürüne tıklayınca büyük fotoğraflı detay paneli açılır
  (masaüstünde sağdan, telefonda alttan; ←/→ ile gezinme). Ürün fotoğrafı: `src/data/menu.js` içindeki `img` alanı.

## Uyarlama

- Metinler ve medya: `src/data/site.js` (`MEDIA` içinde tüm görsel/video adresleri)
- Menü, fiyatlar, marka/iletişim: `src/data/menu.js`
- Renkler ve fontlar: `src/styles/main.css` başındaki `:root`

### Fotoğraflar / videolar
Şu an Unsplash (fotoğraf) ve Mixkit (video) üzerindeki ücretsiz lisanslı içerikler CDN'den, otomatik boyut + AVIF/WebP ile yükleniyor.
Restoranın kendi Instagram fotoğraflarını kullanmak için dosyaları `public/media/` klasörüne koyup `MEDIA` içindeki adresleri
`'/media/dosya.jpg'` şeklinde değiştirin. (Instagram'dan otomatik çekme, hesap girişi ve Instagram API izni gerektirdiği için şablona eklenmedi.)

### Rezervasyon formu
`src/App.jsx` → `Contact` içindeki `TODO` satırına kendi API / Formspree / WhatsApp entegrasyonunuzu ekleyin.

## Performans
Video yalnızca ekrandayken oynar, ikinci video tembel yüklenir; görseller `srcset` + `loading="lazy"` ile gelir;
tüm hareketler yalnızca `transform`/`opacity`/`clip-path` kullanır; JS paketi ~110 KB (gzip).
