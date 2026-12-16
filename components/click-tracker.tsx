"use client"
import { useEffect } from "react"
import { trackEvent } from "@/lib/analytics"

/** Watches every link on the site and reports the ones that matter: WhatsApp, calls, Uber Eats, social, reviews and directions. */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a")
      const href = a?.getAttribute("href")
      if (!a || !href) return
      const page = window.location.pathname
      if (href.startsWith("https://wa.me") || href.includes("api.whatsapp.com")) trackEvent("whatsapp_click", { page_path: page, link_text: (a.textContent || "").trim().slice(0, 60) })
      else if (href.startsWith("tel:")) trackEvent("call_click", { page_path: page })
      else if (href.includes("ubereats.com")) trackEvent("uber_eats_click", { page_path: page })
      else if (href.includes("g.page/r/") || href.includes("search.google.com/local/writereview")) trackEvent("review_click", { page_path: page })
      else if (href.includes("google.com/maps")) trackEvent("directions_click", { page_path: page })
      else if (/instagram\.com|facebook\.com|tiktok\.com/.test(href)) trackEvent("social_click", { network: /instagram/.test(href) ? "instagram" : /facebook/.test(href) ? "facebook" : "tiktok", page_path: page })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])
  return null
}
