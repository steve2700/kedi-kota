import { GA4_MEASUREMENT_ID, GOOGLE_ADS_CONVERSION_ID, GTM_ID } from "@/lib/analytics"

/** Loads Google Analytics 4 (and Google Ads, if set) with gtag.js, or Tag Manager if a GTM ID is set. */
export function GoogleTags() {
  const first = GA4_MEASUREMENT_ID || GOOGLE_ADS_CONVERSION_ID
  const config = [GA4_MEASUREMENT_ID, GOOGLE_ADS_CONVERSION_ID].filter(Boolean).map((id) => `gtag('config','${id}');`).join("")
  return (
    <>
      {first && !GTM_ID && (
        <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${first}`} />
          <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${config}` }} />
        </>
      )}
      {GTM_ID && (
        <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');` }} />
      )}
    </>
  )
}

export function GoogleTagsNoscript() {
  if (!GTM_ID) return null
  return <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} /></noscript>
}
