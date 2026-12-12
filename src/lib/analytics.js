import { IS_PREVIEW, META_PIXEL_ID } from '../config'

/*
 * Meta Pixel, loaded the way Meta's own snippet does it: a queueing stub, then the async script,
 * so calls made before it arrives are sent once it does. Off until META_PIXEL_ID is set, and in
 * preview builds.
 */
const ENABLED = Boolean(META_PIXEL_ID) && !IS_PREVIEW

function ensurePixel() {
  if (!ENABLED || typeof window === 'undefined') return null
  if (window.fbq) return window.fbq

  const fbq = function (...args) {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue.push(args)
  }
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  /* fbevents.js would otherwise send its own PageView on every route change, doubling ours. */
  fbq.disablePushState = true
  window.fbq = fbq
  window._fbq = fbq

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)
  fbq('init', META_PIXEL_ID)
  return fbq
}

export function trackPageView() {
  ensurePixel()?.('track', 'PageView')
}

/** A Meta standard event, e.g. Lead when a demo request is sent. */
export function trackEvent(name, params) {
  ensurePixel()?.('track', name, params)
}
