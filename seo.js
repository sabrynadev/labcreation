export function officialOrigin(env) {
  try {
    const url = new URL(env.VITE_SITE_URL)
    return url.protocol === 'https:' && !url.username && !url.password && url.pathname === '/' && !url.search && !url.hash ? url.origin : ''
  } catch {
    return ''
  }
}

export const shareImage = '/images/hero.webp'
