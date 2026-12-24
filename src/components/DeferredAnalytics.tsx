"use client"

import { useEffect, useState } from "react"
import Script from "next/script"
import { OPENAI_PIXEL_SNIPPET } from "@/lib/openaiPixel"

const DEFER_MS = 10_000

export default function DeferredAnalytics() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    let idleId: number | undefined
    const enable = () => setEnabled(true)
    const schedule = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(enable, { timeout: 3_000 })
      } else {
        enable()
      }
    }

    const timer = window.setTimeout(schedule, DEFER_MS)
    const events: Array<keyof WindowEventMap> = ["pointerdown", "keydown"]
    events.forEach((event) => window.addEventListener(event, enable, { once: true, passive: true }))

    return () => {
      window.clearTimeout(timer)
      if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId)
      events.forEach((event) => window.removeEventListener(event, enable))
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      {/* OpenAI Ads pixel. Previously loaded in <head> ahead of the page; now deferred
          with the other trackers. Any click or keypress loads it immediately, so lead
          events from forms (trackOpenAILead) are still captured. */}
      {OPENAI_PIXEL_SNIPPET.trim() ? (
        <Script id="openai-pixel" strategy="afterInteractive">{OPENAI_PIXEL_SNIPPET}</Script>
      ) : null}
      {/* Google Ads, then Google Tag Manager. Both share dataLayer. If GTM runs before
          gtag.js is ready, it reads the Ads config and adds a second gtag.js to <head>, so
          GTM starts once gtag.js has loaded (or failed, e.g. an ad blocker). gtag.js is not
          a <Script src> because next/script also adds a preload link for it in <head>. */}
      <Script id="google-ads-and-tag-manager" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'AW-981187918');
        (function(d){
        function loadGtm(){
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
        var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
        j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-PZPNXDVD');
        }
        var g=d.createElement('script');g.async=true;g.onload=g.onerror=loadGtm;
        g.src='https://www.googletagmanager.com/gtag/js?id=AW-981187918';d.body.appendChild(g);
        })(document);
      `}</Script>
      <Script id="facebook-pixel" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
        (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init','1435433223444500');fbq('track','PageView');
      `}</Script>
      <Script id="leadsquared-tracker" strategy="afterInteractive">{`
        (function(){var t=document.createElement('script');t.src='https://web.mxradon.com/t/Tracker.js';
        t.async=true;t.onload=function(){if(typeof pidTracker==='function')pidTracker('18802');};
        document.body.appendChild(t);})();
      `}</Script>
    </>
  )
}
