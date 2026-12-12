import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { APP_NAME, SITE_URL } from '../config'
import { trackPageView } from '../lib/analytics'

const HOME_TITLE = 'BoxTruckManage - Box Truck Dispatch Platform Built Around Your Fleet'

/* Each page's one address for search engines (aliases point to it) and its tab title. */
const PAGES = {
  '/': { canonical: '/', title: HOME_TITLE },
  '/book-demo': { canonical: '/', title: HOME_TITLE },
  '/book': { canonical: '/', title: HOME_TITLE },
  '/demo': { canonical: '/', title: HOME_TITLE },
  '/privacy': { canonical: '/privacy-policy', title: `Privacy Policy - ${APP_NAME}` },
  '/privacy-policy': { canonical: '/privacy-policy', title: `Privacy Policy - ${APP_NAME}` },
  '/terms': { canonical: '/terms-and-conditions', title: `Terms and Conditions - ${APP_NAME}` },
  '/terms-and-conditions': { canonical: '/terms-and-conditions', title: `Terms and Conditions - ${APP_NAME}` },
  '/deleteaccount': { canonical: '/delete-account', title: `Delete your account - ${APP_NAME}`, private: true },
  '/delete-account': { canonical: '/delete-account', title: `Delete your account - ${APP_NAME}`, private: true },
  '/account-deletion': { canonical: '/delete-account', title: `Delete your account - ${APP_NAME}`, private: true },
}

function setCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = href
}

/* On every route change: canonical URL, title, and a Pixel page view (not on account deletion). */
export function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = PAGES[pathname.replace(/\/+$/, '') || '/'] ?? PAGES['/']
    setCanonical(`${SITE_URL}${page.canonical === '/' ? '/' : page.canonical}`)
    document.title = page.title
    if (!page.private) trackPageView()
  }, [pathname])

  return null
}
