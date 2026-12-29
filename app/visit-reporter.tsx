'use client'

import { useEffect } from 'react'

type NetworkNavigator = Navigator & { connection?: { effectiveType?: string } }

const visitKey = 'tp-visit-reported'
let reporting = false

export default function VisitReporter() {
  useEffect(() => {
    const browser = navigator as NetworkNavigator & {
      globalPrivacyControl?: boolean
    }
    if (browser.globalPrivacyControl || browser.doNotTrack === '1') return

    function report() {
      if (document.visibilityState !== 'visible' || reporting) return
      try {
        if (sessionStorage.getItem(visitKey)) return
      } catch {
        // Storage can be restricted. The module guard still works on this page.
      }

      reporting = true
      void fetch('/api/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ connection: browser.connection?.effectiveType }),
        keepalive: true,
      })
        .then((response) => {
          if (response.ok) {
            sessionStorage.setItem(visitKey, '1')
          } else {
            reporting = false
          }
        })
        .catch(() => {
          reporting = false
        })
    }

    report()
    document.addEventListener('visibilitychange', report)
    return () => document.removeEventListener('visibilitychange', report)
  }, [])

  return null
}
