/// <reference types="vite-plugin-pwa/client" />
/// <reference types="vite/client" />
import { registerSW } from 'virtual:pwa-register'

/**
 * Keep installed copies fresh. With registerType 'autoUpdate' the page reloads itself once a new
 * service worker takes control; browsers only look for one on navigation, so phones that leave the
 * app open for days never notice a deploy. Ask explicitly when the app returns to the foreground, so a reload lands when you open it, never mid-question.
 */
export function initPwaUpdates() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  registerSW({
    immediate: true,
    onRegisteredSW(_url, reg) {
      if (!reg) return
      let busy = false
      const check = async () => {
        if (busy || !navigator.onLine) return
        busy = true
        try { await reg.update() } catch { /* offline or transient: try again next time */ } finally { busy = false }
      }
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') void check() })
    },
  })
}
