import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BRAND, getLang, getMenu, setLang, formatPrice } from './data/menu'
import { getCopy, MEDIA, src, srcSet, url } from './data/site'
import { initFx, gsap, isDesktop, lockScroll } from './lib/fx'
import Img from './components/Img'

const lang = getLang()
const C = getCopy(lang)
const MENU = getMenu(lang)
document.documentElement.lang = lang
const pad = (n) => String(n).padStart(2, '0')

function Hero() {
  const k = C.corners
  return (
    <section className="hero" id="top">
      <div className="hero-pin">
        <div className="hero-media">
          <video autoPlay muted loop playsInline preload="auto" poster={src(MEDIA.heroPoster, 1600)} aria-hidden="true">
            <source src={MEDIA.heroVideo} type="video/mp4" />
          </video>
        </div>
        <div className="hero-shade" />
        <div className="hero-ink" />

        {/* Sayfa rengi perde: marka harfleri delik → video harflerin içinden görünür */}
        <svg className="hero-svg" aria-hidden="true">
          <defs>
            <mask id="brand-hole" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#fff" />
              <text className="brand-svg" x="50%" y="50%" fill="#000">
                {BRAND.name}
              </text>
            </mask>
            {/* kapak: üstteki perde (cv-top) ile alttaki beyaz yazı (cv-bot) aynı çizgiden ayrılır */}
            <clipPath id="cover-top" clipPathUnits="userSpaceOnUse">
              <rect className="cv-top" x="0" y="0" width="100%" height="100%" />
            </clipPath>
            <clipPath id="cover-bot" clipPathUnits="userSpaceOnUse">
              <rect className="cv-bot" x="0" y="100%" width="100%" height="100%" />
            </clipPath>
          </defs>
          <rect className="hero-veil" width="100%" height="100%" mask="url(#brand-hole)" clipPath="url(#cover-top)" />
          <g clipPath="url(#cover-bot)">
            <text className="brand-svg brand-solid" x="50%" y="50%">
              {BRAND.name}
            </text>
          </g>
        </svg>

        <nav className="corner tl">
          <a href={url('menu/')}>{k.menu}</a>
          <a href="#about">{k.story}</a>
        </nav>
        <nav className="corner tr">
          <button type="button" onClick={() => setLang(C.other.toLowerCase())}>
            {C.other}
          </button>
          <a href="#rezervasyon" className="corner-pill">
            {k.reserve}
          </a>
        </nav>
        <div className="corner bl">
          <span>{k.place}</span>
          <span>{k.hours}</span>
        </div>
        <a className="corner br" href="#intro">
          {k.scroll} <span className="arrow-down">↓</span>
        </a>

        <p className="hero-tag">{C.heroTag}</p>
        <h1 className="sr-only">{BRAND.full}</h1>
      </div>
    </section>
  )
}

function Bar() {
  const k = C.corners
  return (
    <header className="bar bar-home">
      <nav className="bar-l">
        <a href={url('menu/')}>{k.menu}</a>
        <a href="#about" className="hide-m">
          {k.story}
        </a>
        <a href="#galeri" className="hide-m">
          {C.gallery.nav}
        </a>
      </nav>
      <a href="#top" className="bar-brand" aria-label={BRAND.full}>
        {BRAND.name}
      </a>
      <nav className="bar-r">
        <button type="button" className="hide-m" onClick={() => setLang(C.other.toLowerCase())}>
          {C.other}
        </button>
        <a href="#rezervasyon" className="bar-cta">
          {k.reserve}
        </a>
      </nav>
    </header>
  )
}

function Intro() {
  return (
    <section className="intro" id="intro">
      <p className="eyebrow" data-reveal>
        {C.intro.label}
      </p>
      <p className="intro-text" data-words data-speed="0.35">
        {C.intro.text}
      </p>
    </section>
  )
}

function About() {
  const a = C.about
  const speeds = [0.35, 1.25, 0.8]
  return (
    <section className="about" id="about">
      <div className="about-txt" data-speed="0.45">
        <p className="eyebrow" data-reveal>
          {a.label}
        </p>
        <h2 className="h2" data-reveal>
          {a.title}
        </h2>
        <p className="lead" data-reveal=".1">
          {a.text}
        </p>
        <a href={url('menu/')} className="link" data-reveal=".2">
          {a.link} <span>→</span>
        </a>
      </div>
      {/* boşlukta süzülen, üst üste binen görseller */}
      <div className="about-stage">
        <div className="about-3d">
          {MEDIA.about.map((u, i) => (
            <figure key={u} className={`fl fl${i + 1}`} data-speed={speeds[i]}>
              <div className="fl-z">
                <div className="fl-in">
                  <div className="fl-img" data-img>
                    <Img url={u} alt={a.captions[i]} w={1000} sizes="(min-width: 992px) 26vw, 60vw" />
                  </div>
                  <figcaption>
                    <span>{pad(i + 1)}</span> {a.captions[i]}
                  </figcaption>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Tembel yüklenen, yalnızca görünürken oynayan sessiz video */
function Clip({ clip, className }) {
  // geniş ve yüksek çözünürlüklü ekranlarda varsa HD dosya
  const file = clip.hd && window.innerWidth * (window.devicePixelRatio || 1) > 2200 ? clip.hd : clip.src
  return <video className={className} data-lazy={file} poster={clip.poster} muted loop playsInline preload="none" aria-hidden="true" />
}

/* Tanıtım metninden sonra tam genişlik video arası */
function MediaBreak() {
  const b = C.breakA
  return (
    <section className="mbreak">
      <div className="mbreak-media" data-clip>
        <div className="mbreak-vid" data-img>
          <Clip clip={MEDIA.clips.venue} />
        </div>
        <div className="mbreak-shade" />
        <div className="mbreak-cap" data-speed="0.4">
          <p className="eyebrow">{b.label}</p>
          <p className="mbreak-t">{b.text}</p>
        </div>
      </div>
    </section>
  )
}

/* Rakamlar: yan yana; tek sıradakiler soldan, çift sıradakiler sağdan kayarak gelir */
function Stats() {
  return (
    <section className="stats">
      {C.stats.map(([n, l], i) => {
        const num = parseInt(n, 10)
        return (
          <div key={l} className="stat" data-slide={i % 2 ? 'r' : 'l'}>
            <span className="stat-i">{pad(i + 1)}</span>
            <span className="stat-n" data-count={num} data-suffix={n.replace(String(num), '')}>
              {n}
            </span>
            <span className="stat-l">{l}</span>
          </div>
        )
      })}
    </section>
  )
}

/* Bölümler arası alıntı */
function Quote({ q }) {
  return (
    <section className="quote">
      <blockquote data-speed="0.5">
        <p data-words>{q.text}</p>
        <footer data-reveal>
          <b>{q.by}</b> {q.role && <span>· {q.role}</span>}
        </footer>
      </blockquote>
    </section>
  )
}

/* Mahzen: büyük video + metin + sommelier alıntısı */
function Cellar() {
  const c = C.cellar
  return (
    <section className="cellar">
      <div className="cellar-media" data-img data-clip>
        <Clip clip={MEDIA.clips.wine} />
      </div>
      <div className="cellar-txt" data-speed="0.35">
        <p className="eyebrow" data-reveal>
          {c.label}
        </p>
        <h2 className="h2" data-reveal>
          {c.title}
        </h2>
        <p className="lead" data-reveal=".1">
          {c.text}
        </p>
        <blockquote className="cellar-q" data-reveal=".15">
          <p>{c.quote}</p>
          <cite>{c.by}</cite>
        </blockquote>
        <div className="cellar-img" data-img data-speed="0.8">
          <Img url={MEDIA.cellar} alt="" w={700} sizes="(min-width: 992px) 18vw, 40vw" />
        </div>
        <a href={url('menu/#icecek')} className="link" data-reveal=".2">
          {c.link} <span>→</span>
        </a>
      </div>
    </section>
  )
}

/* Menü grupları: satır listesi + imleci izleyen görsel */
function Groups() {
  const g = C.groups
  const prev = useRef(null)
  const [img, setImg] = useState(null)
  useEffect(() => {
    const el = prev.current
    if (!el || !window.matchMedia('(hover: hover)').matches) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
    const move = (e) => {
      xTo(e.clientX + 24)
      yTo(e.clientY - 120)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return (
    <section className="groups" id="menu">
      <div className="sec-head" data-speed="0.3">
        <div>
          <p className="eyebrow" data-reveal>
            {g.label}
          </p>
          <h2 className="h2" data-reveal>
            {g.title}
          </h2>
        </div>
        <a href={url('menu/')} className="link" data-reveal>
          {g.all} <span>→</span>
        </a>
      </div>
      <ul className="rows" onMouseLeave={() => setImg(null)}>
        {MENU.map((c, i) => (
          <li key={c.id} data-reveal={i * 0.05}>
            <a href={url(`menu/#${c.id}`)} className="row" onMouseEnter={() => setImg(MEDIA.categories[c.id])}>
              <span className="row-n">{pad(i + 1)}</span>
              <span className="row-t">{c.title}</span>
              <span className="row-d">{c.note}</span>
              <span className="row-c">
                {c.items.length} {g.items}
              </span>
              <span className="row-a">→</span>
              <span className="row-thumb">
                <Img url={MEDIA.categories[c.id]} alt="" w={400} sizes="96px" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className={`row-preview ${img ? 'on' : ''}`} ref={prev} aria-hidden="true">
        {MENU.map((c) => (
          <Img key={c.id} url={MEDIA.categories[c.id]} alt="" w={600} sizes="300px" className={MEDIA.categories[c.id] === img ? 'on' : ''} />
        ))}
      </div>
    </section>
  )
}

function Featured() {
  const f = C.featured
  const picks = MENU.flatMap((c) => c.items.filter((i) => i.tags.includes('chef')).map((i) => ({ ...i, cat: c.id })))
  return (
    <section className="feat">
      <div className="feat-head sec-head">
        <div>
          <p className="eyebrow">{f.label}</p>
          <h2 className="h2">{f.title}</h2>
        </div>
        <a href={url('menu/')} className="link">
          {f.all} <span>→</span>
        </a>
      </div>
      <div className="feat-track">
        {picks.map((p, i) => (
          <a key={p.key} href={url(`menu/#${p.cat}`)} className="dish">
            <div className="dish-img" data-img>
              <Img url={MEDIA.dishes[i % MEDIA.dishes.length]} alt={p.name} w={900} sizes="(min-width: 992px) 30vw, 78vw" />
            </div>
            <div className="dish-meta">
              <h3>{p.name}</h3>
              <span>{formatPrice(p.price, lang)}</span>
            </div>
            <p>{p.desc}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

function Band() {
  const b = C.band
  return (
    <section className="band">
      <div className="band-pin">
        <p className="band-label">{b.label}</p>
        <div className="band-media">
          <video data-lazy={MEDIA.kitchenVideo} muted loop playsInline preload="none" poster={src(MEDIA.kitchenPoster, 1600)} aria-hidden="true" />
          <div className="band-shade" />
        </div>
        <blockquote className="band-q">
          <p>{b.quote}</p>
          <cite>{b.by}</cite>
        </blockquote>
      </div>
    </section>
  )
}

function Steps() {
  const s = C.steps
  return (
    <section className="steps">
      <div className="sec-head" data-speed="0.3">
        <div>
          <p className="eyebrow" data-reveal>
            {s.label}
          </p>
          <h2 className="h2" data-reveal>
            {s.title}
          </h2>
        </div>
      </div>
      <ol className="steps-list">
        {s.items.map(([t, d], i) => (
          <li key={t} data-reveal={i * 0.1}>
            <div className="step-media" data-img>
              {MEDIA.steps[i] ? <Img url={MEDIA.steps[i]} alt={t} w={700} sizes="(min-width: 992px) 23vw, 90vw" /> : <Clip clip={MEDIA.clips.fire} />}
              <span className="step-n">{pad(i + 1)}</span>
            </div>
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* Galeri: geniş, sütunları farklı hızda kayan ızgara + tıklayınca büyüyen lightbox */
const RATIOS = ['4 / 5', '1 / 1', '3 / 4', '4 / 5', '5 / 4', '3 / 4']
function Gallery() {
  const g = C.gallery
  const desk = isDesktop()
  const list = desk ? MEDIA.gallery : MEDIA.gallery.slice(0, 8)
  const ncol = desk ? 4 : 2
  const speeds = desk ? [0.3, 1.3, 0.6, 1.6] : [0.3, 1.1]
  const cols = Array.from({ length: ncol }, (_, c) => list.map((u, i) => [u, i]).filter(([, i]) => i % ncol === c))

  const [open, setOpen] = useState(null) // { i, src, w, h, from }
  const box = useRef(null)
  const pic = useRef(null)

  const fit = (ratio) => {
    const mw = Math.min(window.innerWidth * (desk ? 0.82 : 0.92), 1500)
    const mh = window.innerHeight * (desk ? 0.82 : 0.7)
    return ratio > mw / mh ? { w: mw, h: mw / ratio } : { w: mh * ratio, h: mh }
  }
  const show = (i, el) => {
    const img = el.querySelector('img')
    const r = el.getBoundingClientRect()
    setOpen({ i, src: img.currentSrc || img.src, ...fit(r.width / r.height), from: r })
  }
  const go = (d) =>
    setOpen((o) => {
      const i = (o.i + d + list.length) % list.length
      const ratio = parseFloat(RATIOS[i % RATIOS.length].split('/')[0]) / parseFloat(RATIOS[i % RATIOS.length].split('/')[1])
      return { i, src: src(list[i], 1200), ...fit(ratio), dir: d }
    })
  const close = () =>
    gsap.to(box.current, {
      autoAlpha: 0,
      duration: 0.35,
      onComplete: () => {
        setOpen(null)
        lockScroll(false)
      },
    })

  useLayoutEffect(() => {
    if (!open) return
    lockScroll(true)
    const el = pic.current
    if (open.from) {
      // FLIP: küçük karenin yerinden ekranın ortasına büyü
      gsap.set(box.current, { autoAlpha: 1 })
      gsap.fromTo('.lb-bg', { opacity: 0 }, { opacity: 1, duration: 0.5 })
      const b = el.getBoundingClientRect()
      const a = open.from
      gsap.fromTo(
        el,
        { x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2), scaleX: a.width / b.width, scaleY: a.height / b.height },
        { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.9, ease: 'expo.out' },
      )
      gsap.fromTo('.lb-ui', { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.35 })
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const key = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])

  return (
    <section className="gallery" id="galeri">
      <div className="sec-head" data-speed="0.3">
        <div>
          <p className="eyebrow" data-reveal>
            {g.label}
          </p>
          <h2 className="h2" data-reveal>
            {g.title}
          </h2>
        </div>
        <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="link" data-reveal>
          {g.handle} <span>↗</span>
        </a>
      </div>
      <div className="gal-cols">
        {cols.map((col, c) => (
          <div key={c} className="gal-col" data-speed={speeds[c]}>
            {col.map(([u, i]) => (
              <button key={u} type="button" className="gal" onClick={(e) => show(i, e.currentTarget)} aria-label={`${g.title} ${i + 1}`}>
                <span className="gal-img" data-img style={{ aspectRatio: RATIOS[i % RATIOS.length] }}>
                  <Img url={u} alt="" w={800} sizes={desk ? '24vw' : '48vw'} />
                </span>
                <span className="gal-plus" aria-hidden="true">
                  +
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>

      {open &&
        createPortal(
        <div className="lb" ref={box} role="dialog" aria-modal="true">
          <div className="lb-bg" onClick={close} />
          <img
            ref={pic}
            className="lb-img"
            src={open.src}
            srcSet={open.from ? undefined : srcSet(list[open.i])}
            sizes="90vw"
            alt=""
            style={{ width: open.w, height: open.h, opacity: open.from ? 1 : 0 }}
            key={open.i}
            onLoad={(e) => {
              // önceki/sonraki: yeni görsel yüklenince kayarak gelir
              if (!open.from && !e.currentTarget.dataset.in) {
                e.currentTarget.dataset.in = 1
                gsap.fromTo(e.currentTarget, { opacity: 0, x: open.dir * 50 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' })
              }
              // önce önbellekteki küçük görsel, sonra büyük çözünürlük
              if (!e.currentTarget.srcset) {
                e.currentTarget.sizes = '90vw'
                e.currentTarget.srcset = srcSet(list[open.i])
              }
            }}
          />
          <div className="lb-ui">
            <span className="lb-count">
              {pad(open.i + 1)} / {pad(list.length)}
            </span>
            <button type="button" className="lb-close" onClick={close} aria-label="Kapat">
              ×
            </button>
            <button type="button" className="lb-nav lb-prev" onClick={() => go(-1)} aria-label="Önceki">
              ←
            </button>
            <button type="button" className="lb-nav lb-next" onClick={() => go(1)} aria-label="Sonraki">
              →
            </button>
          </div>
        </div>,
          document.body,
        )}
    </section>
  )
}

const TIMES = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30']
function Contact() {
  const c = C.contact
  const f = c.form
  const [sent, setSent] = useState(false)
  const [guests, setGuests] = useState(2)
  const [area, setArea] = useState(0)
  return (
    <section className="contact" id="rezervasyon">
      <div className="contact-head" data-speed="0.3">
        <p className="eyebrow" data-reveal>
          {c.label}
        </p>
        <h2 className="contact-title" data-reveal>
          {c.title}
        </h2>
      </div>
      <div className="contact-body">
        <div className="contact-info">
          <p className="lead" data-reveal>
            {c.text}
          </p>
          <dl className="info" data-reveal=".1">
            <div className="info-hours">
              <dt>{c.hoursTitle}</dt>
              {c.hours.map(([d, h]) => (
                <dd key={d}>
                  <span>{d}</span>
                  <b>{h}</b>
                </dd>
              ))}
            </div>
            <div>
              <dt>{c.addressTitle}</dt>
              <dd>
                <a href={BRAND.mapHref} target="_blank" rel="noreferrer">
                  {BRAND.address} ↗
                </a>
              </dd>
            </div>
            <div>
              <dt>{c.contactTitle}</dt>
              <dd>
                <a href={BRAND.phoneHref}>{BRAND.phone}</a>
              </dd>
              <dd>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </dd>
              <dd>
                <a href={BRAND.whatsapp} target="_blank" rel="noreferrer">
                  {c.whatsapp} ↗
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form
          className="form"
          data-reveal=".15"
          onSubmit={(e) => {
            e.preventDefault()
            // TODO (şablon): formu kendi API / Formspree / WhatsApp entegrasyonunuza bağlayın
            setSent(true)
          }}
        >
          {sent ? (
            <div className="sent" role="status">
              <p className="sent-t">{f.sentTitle}</p>
              <p>{f.sent}</p>
              <button type="button" className="link" onClick={() => setSent(false)}>
                {f.again} <span>→</span>
              </button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label>
                  <span>{f.name}</span>
                  <input required name="name" autoComplete="name" />
                </label>
                <label>
                  <span>{f.phone}</span>
                  <input required name="phone" type="tel" autoComplete="tel" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  <span>{f.date}</span>
                  <input required name="date" type="date" min={new Date().toISOString().slice(0, 10)} />
                </label>
                <label>
                  <span>{f.time}</span>
                  <select name="time" defaultValue="20:00">
                    {TIMES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
              </div>
              <fieldset className="chips">
                <legend>{f.guests}</legend>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <button key={n} type="button" className={guests === n ? 'on' : ''} aria-pressed={guests === n} onClick={() => setGuests(n)}>
                    {n === 8 ? '8+' : n}
                  </button>
                ))}
              </fieldset>
              <fieldset className="chips chips-wide">
                <legend>{f.area}</legend>
                {f.areas.map((a, i) => (
                  <button key={a} type="button" className={area === i ? 'on' : ''} aria-pressed={area === i} onClick={() => setArea(i)}>
                    {a}
                  </button>
                ))}
              </fieldset>
              <label>
                <span>{f.note}</span>
                <textarea name="note" rows="2" placeholder={f.notePh} />
              </label>
              <div className="form-end">
                <button type="submit" className="btn">
                  {f.send} →
                </button>
                <small>{f.hint}</small>
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

/* Sosyal medya ikonları (tek renk, currentColor) */
const SOCIAL = [
  ['Instagram', BRAND.instagram, 'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z'],
  ['Facebook', BRAND.facebook, 'M13.5 21.9v-8h2.7l.4-3.1h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.6v3.1h2.7v8h3.2z'],
  ['TikTok', BRAND.tiktok, 'M16.6 5.8a4.3 4.3 0 0 1-1-2.8h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.2a7.3 7.3 0 0 0 4.3 1.4V7.5a4.3 4.3 0 0 1-3.4-1.7z'],
  ['YouTube', BRAND.youtube, 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z'],
  ['WhatsApp', BRAND.whatsapp, 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a17 17 0 0 1-1.7-.6 13.4 13.4 0 0 1-5.1-4.5 5.8 5.8 0 0 1-1.2-3.1 3.4 3.4 0 0 1 1-2.5 1.1 1.1 0 0 1 .8-.4h.6c.2 0 .4 0 .7.5l1 2.3c.1.2.1.4 0 .6l-.3.5-.5.5c-.1.2-.3.3-.1.6a9.3 9.3 0 0 0 1.7 2.1 8.4 8.4 0 0 0 2.4 1.5c.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.2.6.4a2.6 2.6 0 0 1-.1 1.6z'],
]

/* Dev marka: footer genişliğine tam sığar; harfler ayrı ayrı yükselir */
function BrandLetters() {
  const row = useRef(null)
  useEffect(() => {
    const el = row.current
    if (!el) return
    const fit = () => {
      el.style.setProperty('--fs', '100px')
      const w = [...el.children].reduce((s, c) => s + c.getBoundingClientRect().width, 0)
      if (w) el.style.setProperty('--fs', (100 * el.clientWidth) / w + 'px')
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <p className="fb" ref={row} aria-label={BRAND.name}>
      {[...BRAND.name].map((ch, i) => (
        <span className="fb-l" key={i} aria-hidden="true">
          {ch}
        </span>
      ))}
    </p>
  )
}

function Footer() {
  const t = C.footer
  const big = [
    [C.corners.menu, url('menu/')],
    [t.story, '#about'],
    [t.gallery, '#galeri'],
    [C.corners.reserve, '#rezervasyon'],
  ]
  return (
    <footer className="foot">
      <div className="foot-main">
        <nav className="foot-big">
          {big.map(([n, h]) => (
            <a key={n} href={h}>
              {n}
            </a>
          ))}
        </nav>
        <div className="foot-cols">
          <div>
            <h4>{t.visit}</h4>
            <a href={BRAND.mapHref} target="_blank" rel="noreferrer">
              {BRAND.address}
            </a>
          </div>
          <div>
            <h4>{t.hours}</h4>
            {t.hoursShort.map(([d, h]) => (
              <span key={d}>
                {d} · {h}
              </span>
            ))}
          </div>
          <div>
            <h4>{t.contact}</h4>
            <a href={BRAND.phoneHref}>{BRAND.phone}</a>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <a href={BRAND.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
          <div className="foot-meta">
            <div className="foot-social">
              {SOCIAL.filter(([n]) => n !== 'WhatsApp').map(([n, href, d]) => (
                <a key={n} href={href} target="_blank" rel="noreferrer" aria-label={n} title={n}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={d} />
                  </svg>
                </a>
              ))}
            </div>
            <nav className="foot-legal">
              {t.legal.map((l) => (
                <a key={l} href="#">
                  {l}
                </a>
              ))}
              <span>
                © {new Date().getFullYear()} {BRAND.full}
              </span>
            </nav>
          </div>
        </div>
      </div>
      <div className="foot-ground">
        <BrandLetters />
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    initFx()
  }, [])
  return (
    <>
      <Bar />
      <main>
        <Hero />
        <Intro />
        <MediaBreak />
        <About />
        <Stats />
        <Groups />
        <Quote q={C.quoteA} />
        <Featured />
        <Band />
        <Steps />
        <Cellar />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
