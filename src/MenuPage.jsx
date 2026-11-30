import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BRAND, formatPrice, getLang, getMenu, getTags, setLang } from './data/menu'
import { getCopy, MEDIA, src, srcSet, url } from './data/site'
import { initFx, gsap, lockScroll } from './lib/fx'
import Img from './components/Img'

const lang = getLang()
const C = getCopy(lang)
const MENU = getMenu(lang)
const TAGS = getTags(lang)
document.documentElement.lang = lang
const norm = (s) => s.toLocaleLowerCase(lang === 'en' ? 'en' : 'tr').normalize('NFD').replace(/[̀-ͯ]/g, '')
const pad = (n) => String(n).padStart(2, '0')
const TAG_SHORT = { v: 'V', vg: 'VG', gf: 'GF', hot: '🌶', chef: '★' }

export default function MenuPage() {
  const M = C.menuPage
  const [q, setQ] = useState('')
  const [active, setActive] = useState(MENU[0].id)
  const tabs = useRef(null)
  const [dish, setDish] = useState(null)
  const cats = useMemo(() => {
    const n = norm(q.trim())
    return MENU.map((c) => ({ ...c, items: c.items.filter((i) => !n || norm(i.name).includes(n) || norm(i.desc).includes(n)) })).filter((c) => c.items.length)
  }, [q])

  useEffect(() => {
    initFx()
    const id = location.hash.slice(1)
    const el = id && document.getElementById(id)
    const off = [...document.querySelectorAll('[data-stick]')].reduce((s, x) => s + x.offsetHeight, 0) + 8
    if (el) setTimeout(() => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off }), 80)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-35% 0px -60% 0px' })
    document.querySelectorAll('.mcat').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [cats])

  // etkin sekme her zaman şeritte görünür kalsın (mobilde kaydırılabilir şerit)
  useEffect(() => {
    const bar = tabs.current
    const a = bar?.querySelector('.on')
    if (a) bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' })
  }, [active])

  const search = (cls) => (
    <input className={`menu-search ${cls}`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={M.search} aria-label={M.search} />
  )

  return (
    <>
      <header className="bar bar-static" data-stick>
        <a href={url('')} className="bar-back">
          ← <span>{M.back}</span>
        </a>
        <a href={url('')} className="bar-brand">
          {BRAND.name}
        </a>
        <nav>
          <button type="button" onClick={() => setLang(C.other.toLowerCase())}>
            {C.other}
          </button>
          <a href={url('#rezervasyon')} className="bar-cta">
            {C.corners.reserve}
          </a>
        </nav>
      </header>

      <main className="menu">
        <section className="menu-hero">
          <h1 className="h1 menu-title" data-reveal>
            {M.title}
          </h1>
          <div>
            <p className="lead" data-reveal=".1">
              {M.intro}
            </p>
            {search('search-m')}
            <p className="legend">
              {Object.entries(TAGS).map(([k, v]) => (
                <span key={k}>
                  <b>{TAG_SHORT[k]}</b> {v}
                </span>
              ))}
            </p>
          </div>
        </section>

        <div className="menu-nav" data-stick>
          <nav className="menu-tabs" ref={tabs}>
            {MENU.map((c) => (
              <a key={c.id} href={`#${c.id}`} className={active === c.id ? 'on' : ''}>
                {c.title}
              </a>
            ))}
          </nav>
          {search('search-d')}
        </div>

        {cats.length === 0 && <p className="menu-empty">{M.empty}</p>}

        {cats.map((c) => {
          const idx = MENU.findIndex((x) => x.id === c.id)
          return (
            <section key={c.id} id={c.id} className="mcat">
              <div className="mcat-side">
                <div className="mcat-img" data-img>
                  <Img url={MEDIA.categories[c.id]} alt={c.title} sizes="(min-width: 992px) 34vw, 100vw" />
                </div>
              </div>
              <div className="mcat-main">
                <p className="eyebrow">
                  {pad(idx + 1)} · {c.items.length} {C.groups.items}
                </p>
                <h2 className="h2">{c.title}</h2>
                <p className="mcat-note">{c.note}</p>
                <ul className="mitems">
                  {c.items.map((i) => (
                    <li key={i.key} className="mitem" data-reveal>
                      <button type="button" className="mitem-hit" onClick={() => setDish(i.key)} aria-label={`${i.name} — ${M.dish.open}`} />
                      {i.img && (
                        <span className="mthumb" aria-hidden="true">
                          <img src={src(i.img, 160)} srcSet={`${src(i.img, 160)} 1x, ${src(i.img, 320)} 2x`} alt="" loading="lazy" decoding="async" width="72" height="72" />
                        </span>
                      )}
                      <div className="mitem-body">
                      <div className="mitem-top">
                        <h3>{i.name}</h3>
                        <span className="dots" aria-hidden="true" />
                        <span className="mprice">{formatPrice(i.price, lang)}</span>
                      </div>
                      <p>{i.desc}</p>
                      {i.tags.length > 0 && (
                        <div className="mtags">
                          {i.tags.map((t) => (
                            <span key={t} title={TAGS[t]} className={`mtag mtag-${t}`}>
                              {TAG_SHORT[t]} <span>{TAGS[t]}</span>
                            </span>
                          ))}
                        </div>
                      )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )
        })}

        <section className="tasting" data-reveal>
          <p className="eyebrow">{M.tasting[0]}</p>
          <h2 className="h2">{M.tasting[1]}</h2>
          <p className="tasting-price">
            {formatPrice(M.tasting[2], lang)} <span>{M.tasting[3]}</span>
          </p>
          <a href={url('#rezervasyon')} className="btn">
            {C.corners.reserve} →
          </a>
        </section>
      </main>

      {dish && <DishSheet dishKey={dish} onChange={setDish} />}

      <a href={url('#rezervasyon')} className="m-fab">
        {C.corners.reserve} →
      </a>

      <footer className="foot foot-mini">
        <div className="foot-row">
          <span>
            © {new Date().getFullYear()} {BRAND.full}
          </span>
          <span>{BRAND.address}</span>
          <a href={BRAND.phoneHref}>{BRAND.phone}</a>
        </div>
      </footer>
    </>
  )
}

/* Ürün detayı: masaüstünde sağdan açılan panel, telefonda alttan açılan sayfa.
   Büyük fotoğraf yalnızca açılınca yüklenir. */
const ALL = MENU.flatMap((c) => c.items.map((i) => ({ ...i, cat: c })))
function DishSheet({ dishKey, onChange }) {
  const M = C.menuPage.dish
  const idx = ALL.findIndex((d) => d.key === dishKey)
  const d = ALL[idx]
  const box = useRef(null)
  const close = () =>
    gsap.to(box.current, {
      autoAlpha: 0,
      duration: 0.3,
      onComplete: () => {
        lockScroll(false)
        onChange(null)
      },
    })
  const go = (n) => onChange(ALL[(idx + n + ALL.length) % ALL.length].key)

  useLayoutEffect(() => {
    lockScroll(true)
    const mobile = window.innerWidth < 768
    gsap.fromTo(box.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 })
    gsap.fromTo(box.current.querySelector('.ds-panel'), mobile ? { yPercent: 100 } : { xPercent: 100 }, { xPercent: 0, yPercent: 0, duration: 0.7, ease: 'expo.out' })
    return () => lockScroll(false)
  }, [])
  useEffect(() => {
    const p = box.current.querySelector('.ds-in')
    gsap.fromTo(p, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' })
    box.current.querySelector('.ds-panel').scrollTop = 0
    const key = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [dishKey])

  return createPortal(
    <div className="ds" ref={box} role="dialog" aria-modal="true" aria-label={d.name}>
      <div className="ds-bg" onClick={close} />
      <aside className="ds-panel" data-lenis-prevent>
        <button type="button" className="ds-x" onClick={close} aria-label={M.close}>
          ×
        </button>
        <div className="ds-in" key={d.key}>
          <div className="ds-img">
            {d.img && <img src={src(d.img, 900)} srcSet={srcSet(d.img)} sizes="(min-width: 768px) 560px, 100vw" alt={d.name} />}
          </div>
          <div className="ds-txt">
            <p className="eyebrow">{d.cat.title}</p>
            <div className="ds-head">
              <h2>{d.name}</h2>
              <span>{formatPrice(d.price, lang)}</span>
            </div>
            <p className="ds-desc">{d.desc}</p>
            {d.tags.length > 0 && (
              <div className="mtags">
                {d.tags.map((t) => (
                  <span key={t} className={`mtag mtag-${t}`}>
                    {TAG_SHORT[t]} <span>{TAGS[t]}</span>
                  </span>
                ))}
              </div>
            )}
            <a href={url('#rezervasyon')} className="btn ds-cta">
              {M.reserve} →
            </a>
            <p className="ds-note">{M.note}</p>
          </div>
        </div>
        <nav className="ds-nav">
          <button type="button" onClick={() => go(-1)}>
            ← {M.prev}
          </button>
          <span>
            {pad(idx + 1)} / {pad(ALL.length)}
          </span>
          <button type="button" onClick={() => go(1)}>
            {M.next} →
          </button>
        </nav>
      </aside>
    </div>,
    document.body,
  )
}
