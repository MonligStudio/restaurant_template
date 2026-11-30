import { src, srcSet } from '../data/site'

/* Duyarlı, tembel yüklenen görsel (Unsplash CDN: AVIF/WebP + doğru genişlik) */
export default function Img({ url, alt = '', sizes = '100vw', w = 1200, eager = false, className }) {
  return (
    <img
      className={className}
      src={src(url, w)}
      srcSet={srcSet(url)}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
    />
  )
}
