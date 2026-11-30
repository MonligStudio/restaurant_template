/* ------------------------------------------------------------------
   Hareket katmanı: Lenis yumuşak kaydırma + GSAP ScrollTrigger parallax.
   Yalnızca transform / opacity / clip-path canlandırılır (GPU dostu).
------------------------------------------------------------------- */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)
gsap.config({ nullTargetWarn: false })

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isDesktop = () => window.innerWidth >= 992
const EASE = 'power3.out'
let lenis = null

export function initScroll() {
  if (reduced || lenis) return lenis
  // düşük lerp + biraz yavaş tekerlek: daha ağır, "oturaklı" kaydırma
  lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.85, smoothWheel: true })
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  lenis.on('scroll', ScrollTrigger.update)
  // sayfa içi # linkleri
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    const el = document.querySelector(a.getAttribute('href') === '#top' ? 'body' : a.getAttribute('href'))
    if (!el) return
    e.preventDefault()
    // sabit (sticky) üst öğelerin yüksekliği kadar boşluk bırak
    const off = [...document.querySelectorAll('[data-stick]')].reduce((s, x) => s + x.offsetHeight, 0) || 70
    lenis.scrollTo(el, { offset: -off - 8, duration: 1.4 })
  })
  return lenis
}

/* Lightbox vb. açıkken sayfa kaymasın */
export function lockScroll(on) {
  if (lenis) on ? lenis.stop() : lenis.start()
  document.documentElement.classList.toggle('locked', on)
}

/* [data-speed]: farklı hızda kayan öğeler (parallax) */
function parallax(root) {
  root.querySelectorAll('[data-speed]').forEach((el) => {
    const s = parseFloat(el.dataset.speed) * (isDesktop() ? 1 : 0.5)
    gsap.fromTo(el, { y: s * 70 }, { y: -s * 70, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.9 } })
  })
  // görsel kutusunun içinde kayan resim
  root.querySelectorAll('[data-img]').forEach((box) => {
    const img = box.querySelector('img, video')
    if (!img) return
    gsap.fromTo(img, { yPercent: -9, scale: 1.18 }, { yPercent: 9, scale: 1.18, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: 0.9 } })
  })
}

function reveals(root) {
  root.querySelectorAll('[data-reveal]').forEach((el) =>
    gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: EASE, delay: parseFloat(el.dataset.reveal) || 0, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
  )
  // yan yana öğeler: soldan / sağdan kayarak gelir
  root.querySelectorAll('[data-slide]').forEach((el) => {
    const d = el.dataset.slide === 'r' ? 1 : -1
    gsap.fromTo(el, { x: d * Math.min(260, window.innerWidth * 0.22), opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: el.parentElement, start: 'top 95%', end: 'top 45%', scrub: 0.8 } })
  })
  // kelime kelime aydınlanan büyük metin
  root.querySelectorAll('[data-words]').forEach((el) => {
    const split = new SplitText(el, { type: 'words' })
    gsap.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } })
  })
  // perde gibi açılan medya
  root.querySelectorAll('[data-clip]').forEach((el) =>
    gsap.fromTo(el, { clipPath: 'inset(14% 18% 14% 18% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true } }),
  )
  // sayaçlar
  root.querySelectorAll('[data-count]').forEach((el) => {
    const end = parseInt(el.dataset.count, 10)
    const suffix = el.dataset.suffix || ''
    const o = { v: Math.round(end * (end > 1000 ? 0.98 : 0)) }
    gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = Math.round(o.v) + suffix) })
  })
}

/* Hero: video büyür, sayfa rengi perdesi iner; marka yazısının içi delik
   kalır ve video harflerin içinden oynamaya devam eder (SVG mask). */
function hero() {
  const h = document.querySelector('.hero')
  if (!h) return
  // video ekranda değilse dursun (pil ve işlemci)
  const v = h.querySelector('video')
  if (v) new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause())).observe(h)

  /* Kapak: p = perdenin üstten kapladığı oran (1 = tamamen kapalı, 0 = açık).
     Perde (video harflerin içinde) ile beyaz yazı aynı çizgide ayrılır. */
  const top = h.querySelector('.cv-top')
  const bot = h.querySelector('.cv-bot')
  const cover = { p: 1, q: 0 }
  const pc = (n) => (n * 100).toFixed(3) + '%'
  // açılış: perde üstten p kadar kaplar (kenar aşağıdan yukarı kalkar)
  const setCover = () => {
    top.setAttribute('y', '0%')
    top.setAttribute('height', pc(cover.p))
    bot.setAttribute('y', pc(cover.p))
    bot.setAttribute('height', '100%')
  }
  // kaydırma: perde alttan q kadar kaplar (kenar aşağıdan yukarı yükselir)
  const setRise = () => {
    top.setAttribute('y', pc(1 - cover.q))
    top.setAttribute('height', '100%')
    bot.setAttribute('y', '0%')
    bot.setAttribute('height', pc(1 - cover.q))
  }

  // kaydırma: perde aşağıdan yukarı yükselir, video yeniden harflerin içine girer
  /* Markanın uçacağı hedef: üst bardaki logo. Merkezler ve genişlikler eşlenir. */
  const fly = () => {
    const logo = document.querySelector('.bar-home .bar-brand')
    const text = h.querySelector('.brand-solid')
    if (!logo || !text) return { x: 0, y: -window.innerHeight * 0.4, s: 0.2 }
    const b = logo.getBoundingClientRect()
    const t = text.getBBox() // SVG koordinatları; SVG, ekrana göre -2px kaydırılmış
    return {
      x: b.left + b.width / 2 - (t.x + t.width / 2 - 2),
      y: b.top + b.height / 2 - (t.y + t.height / 2 - 2),
      s: b.width / t.width,
    }
  }

  /* Kaydırma (takılmadan): perde aşağıdan yükselir, video harflerin içine girer;
     MONLIG yavaşça yukarı çıkıp küçülerek üst bardaki logoya dönüşür. */
  const build = () => {
    let f = fly()
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: h,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        invalidateOnRefresh: true,
        onRefreshInit: () => (f = fly()),
        // bar görünür olduğu andan itibaren tıklanabilir (sınıf doğrudan ilerlemeye bağlı)
        onUpdate: (self) => document.documentElement.classList.toggle('bar-on', self.progress > 0.78),
        onRefresh: (self) => document.documentElement.classList.toggle('bar-on', self.progress > 0.78),
      },
    })
    tl.to('.hero-media', { scale: 1.15, ease: 'none', duration: 1 }, 0)
      .to('.hero-tag, .corner', { opacity: 0, ease: 'none', duration: 0.15 }, 0)
      .fromTo(cover, { q: 0 }, { q: 1, ease: 'power1.inOut', duration: 0.45, onUpdate: setRise }, 0.04)
      .to('.hero-shade', { opacity: 0.35, ease: 'none', duration: 0.35 }, 0.05)
      .to('.brand-svg', { x: () => f.x, y: () => f.y, scale: () => f.s, transformOrigin: '50% 50%', ease: 'power2.inOut', duration: 1 }, 0)
      // logoya yaklaşırken harflerin içi mürekkep rengine döner
      .to('.hero-ink', { opacity: 1, ease: 'none', duration: 0.22 }, 0.66)
      // logo devri: SVG marka yerine bardaki logo; ardından barın zemini ve menüsü
      .to('.bar-home .bar-brand', { opacity: 1, ease: 'none', duration: 0.05 }, 0.86)
      .to('.brand-svg', { opacity: 0, ease: 'none', duration: 0.05 }, 0.86)
      .to('.bar-home nav', { opacity: 1, ease: 'none', duration: 0.15 }, 0.8)
      .to('.bar-home', { backgroundColor: 'rgba(243, 238, 230, 0.96)', borderBottomColor: 'rgba(29, 23, 18, 0.14)', ease: 'none', duration: 0.12 }, 0.88)
  }
  const settle = () => {
    cover.p = 0
    setCover()
    gsap.set('.hero-tag, .corner', { opacity: 1 })
  }
  if (reduced) {
    gsap.set('.bar-home .bar-brand, .bar-home nav', { opacity: 1 })
    gsap.set('.bar-home', { pointerEvents: 'auto', backgroundColor: 'rgba(243, 238, 230, 0.96)', borderBottomColor: 'rgba(29, 23, 18, 0.14)' })
    return settle()
  }

  // yenilemede tarayıcı eski konuma atlamasın; açılış her zaman en üstten başlar
  if (!location.hash) {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }
  // sayfa bir #bağlantıyla açıldıysa açılış animasyonu atlanır
  if (location.hash) {
    settle()
    return build()
  }

  /* Açılış: önce sayfa renginde zemin + içinden video görünen MONLIG yazısı,
     sonra zemin bir kapak gibi aşağıdan yukarı açılır; yazı beyazlaşır, video arka plana geçer */
  lockScroll(true)
  setCover()
  gsap.set('.hero-shade', { opacity: 0.35 })
  gsap
    .timeline({
      delay: 0.15,
      onComplete: () => {
        lockScroll(false)
        build()
      },
    })
    .fromTo('.brand-svg', { scale: 1.12, transformOrigin: '50% 50%' }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0)
    .fromTo('#brand-hole .brand-svg', { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power2.out' }, 0)
    .fromTo('.hero-media', { scale: 1.15 }, { scale: 1, duration: 3.6, ease: 'power2.out' }, 0)
    .to(cover, { p: 0, duration: 1.5, ease: 'power4.inOut', onUpdate: setCover }, 1.7)
    .to('.hero-shade', { opacity: 1, duration: 1.2, ease: 'power2.inOut' }, 1.9)
    .to('.hero-tag, .corner', { opacity: 1, duration: 0.9, stagger: 0.06, ease: 'power2.out' }, 2.7)
}

/* Hakkımızda: boşlukta süzülen görseller imleçle hafifçe 3B döner */
function aboutTilt() {
  const sec = document.querySelector('.about')
  const rig = sec?.querySelector('.about-3d')
  if (!rig || !window.matchMedia('(hover: hover)').matches) return
  const rx = gsap.quickTo(rig, 'rotationX', { duration: 1.2, ease: 'power3' })
  const ry = gsap.quickTo(rig, 'rotationY', { duration: 1.2, ease: 'power3' })
  sec.addEventListener('mousemove', (e) => {
    ry((e.clientX / window.innerWidth - 0.5) * 14)
    rx(-(e.clientY / window.innerHeight - 0.5) * 10)
  })
  sec.addEventListener('mouseleave', () => (rx(0), ry(0)))
}

/* Video bandı: ortada küçük bir kart olarak başlar, kaydırdıkça tam ekrana büyür */
function band() {
  const sec = document.querySelector('.band')
  if (!sec) return
  const media = sec.querySelector('.band-media')
  const small = isDesktop() ? 'inset(27% 33% 27% 33% round 10px)' : 'inset(30% 14% 30% 14% round 8px)'
  const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true } })
  tl.fromTo(media, { clipPath: small }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power1.inOut', duration: 0.62 }, 0)
    .fromTo(media.querySelector('video'), { scale: 1.35 }, { scale: 1, ease: 'none', duration: 0.62 }, 0)
    .fromTo('.band-label', { opacity: 1 }, { opacity: 0, ease: 'none', duration: 0.15 }, 0.05)
    .fromTo('.band-shade', { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.2 }, 0.5)
    .fromTo('.band-q', { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.25 }, 0.6)
    .to({}, { duration: 0.15 })
}

/* Footer: harfler sağdan sola sırayla yerden yükselir; footer açılınca üst bar kapanır */
function footer() {
  const letters = gsap.utils.toArray('.fb-l')
  if (!letters.length) return
  const desk = isDesktop() && window.innerHeight > 640
  const st = desk
    ? { trigger: 'main', start: 'bottom 75%', end: 'bottom top', scrub: 0.6 }
    : { trigger: '.foot', start: 'top 60%', end: 'bottom bottom', scrub: 0.6 }
  gsap.timeline({ scrollTrigger: st })
    .fromTo(letters, { yPercent: 105 }, { yPercent: 0, ease: 'power3.out', stagger: { each: 0.08, from: 'end' } }, 0.2)
    .from('.foot-big a', { yPercent: 60, opacity: 0, stagger: 0.05, ease: 'power2.out' }, 0)
  ScrollTrigger.create({
    trigger: 'main',
    start: desk ? 'bottom 35%' : 'bottom 20%',
    end: 'max',
    toggleClass: { targets: document.documentElement, className: 'foot-on' },
  })
}

/* Üst bar: hareket yoksa 1,5 sn sonra kendiliğinden kapanır;
   fare, dokunma, tekerlek, klavye ya da kaydırma olunca hemen açılır */
function idleBar() {
  const bar = document.querySelector('.bar-home')
  if (!bar) return
  const root = document.documentElement
  let t
  const hide = () => {
    if (!root.classList.contains('bar-on') || bar.matches(':hover') || bar.querySelector(':focus-visible')) return later()
    root.classList.add('bar-idle')
  }
  const later = () => {
    clearTimeout(t)
    t = setTimeout(hide, 1500)
  }
  const wake = () => {
    root.classList.remove('bar-idle')
    later()
  }
  ;['scroll', 'mousemove', 'wheel', 'touchstart', 'keydown'].forEach((ev) => window.addEventListener(ev, wake, { passive: true }))
  later()
}

/* Öne çıkanlar: masaüstünde dikey kaydırma yatay şeride dönüşür */
function featured() {
  const sec = document.querySelector('.feat')
  const track = sec?.querySelector('.feat-track')
  if (!track || !isDesktop()) return
  const dist = () => track.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(track).paddingLeft)
  gsap.to(track, {
    x: () => -dist(),
    ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true },
  })
}

/* Video bandı ve lazy videolar yalnızca görünürken oynar */
function lazyVideos(root) {
  root.querySelectorAll('video[data-lazy]').forEach((v) => {
    new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = v.dataset.lazy
          v.play().catch(() => {})
        } else v.pause()
      },
      { rootMargin: '200px' },
    ).observe(v)
  })
}

export function initFx(root = document) {
  initScroll()
  lazyVideos(root)
  idleBar()
  if (reduced) return hero()
  // sabitlenen (pin) bölümler sayfa sırasıyla kurulur ki sonraki tetikleyiciler doğru ölçülsün
  hero()
  featured()
  band()
  aboutTilt()
  footer()
  parallax(root)
  reveals(root)
  // görseller yüklendikçe ölçüler değişir
  window.addEventListener('load', () => ScrollTrigger.refresh())
  // yazı tipi yüklenince marka ölçüleri değişir (logoya uçuş hedefi)
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  let w = window.innerWidth
  window.addEventListener('resize', () => {
    if ((w >= 992) !== (window.innerWidth >= 992)) location.reload()
    w = window.innerWidth
  })
}

export { gsap, ScrollTrigger }
