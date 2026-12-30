"use client";

import Script from "next/script";
import {
  GA4_ID,
  GOOGLE_ADS_ID,
  HUBSPOT_PORTAL_ID,
  META_PIXEL_ID,
} from "@/lib/tracking";

export function AnalyticsScripts() {
  const googlePrimaryId = GA4_ID || GOOGLE_ADS_ID;

  return (
    <>
      {/* Meta Pixel */}
      {META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {/* Google Analytics 4 / Google Ads */}
      {googlePrimaryId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${googlePrimaryId}`}
            strategy="afterInteractive"
          />
          <Script id="google-gtag" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              ${GA4_ID ? `gtag('config', '${GA4_ID}');` : ""}
              ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""}
            `}
          </Script>
        </>
      )}

      {/* HubSpot Tracking Code */}
      {HUBSPOT_PORTAL_ID && (
        <Script
          id="hs-script-loader"
          src={`https://js.hs-scripts.com/${HUBSPOT_PORTAL_ID}.js`}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
