import Image from "next/image"
import Link from "next/link"
import { LinkButton, UberEatsButton, WhatsAppButton } from "@/components/buttons"
import { KOTAS, PAP_MEALS, kotaLabel, money, cap } from "@/lib/menu"
import { ADDRESS_LINE } from "@/lib/site"

const PHOTO: Record<string, { file: string; alt: string }> = {
  "kota-1": { file: "kedi-kota-loaded-kota-with-sprite.jpg", alt: "Loaded Kedi Kota kota with a cold Sprite" },
  "kota-2": { file: "kedi-kota-garlic-toasted-kota-peri-peri-sauce.jpg", alt: "Garlic toasted Kedi Kota kota with peri peri sauce" },
  "kota-3": { file: "kedi-kota-tall-loaded-kota-vienna-cheese-egg.jpg", alt: "Tall loaded Kedi Kota kota with cheese and egg" },
  "kota-4": { file: "kedi-kota-loaded-kota-with-fanta.jpg", alt: "Loaded Kedi Kota kota with a cold Fanta" },
}

export const PAP_PHOTO: Record<string, { file: string; alt: string }> = {
  "pap-hardbody": { file: "kedi-kota-pap-hardbody-chicken-coleslaw-morogo.jpg", alt: "Pap with hardbody chicken, coleslaw and morogo" },
  "pap-mogodu": { file: "kedi-kota-pap-mogodu-morogo-beetroot.jpg", alt: "Pap with mogodu, morogo and beetroot" },
  "pap-hlogo": { file: "kedi-kota-pap-slow-cooked-meat-coleslaw-morogo.jpg", alt: "Pap with slow cooked hlogo, coleslaw and morogo" },
  "pap-chicken-malana": { file: "kedi-kota-pap-chicken-malana-morogo-beetroot.jpg", alt: "Pap with chicken malana, morogo and beetroot" },
}

/** Straight after the hero: pick a kota and open WhatsApp with the order already typed. */
export function QuickOrder() {
  return (
    <section id="order" aria-label="Order on WhatsApp" className="mx-auto max-w-7xl px-5 py-12 sm:py-14">
      <p className="mb-3"><span className="kicker text-chrome">ORDER IN ONE TAP</span></p>
      <h2 className="max-w-3xl text-4xl leading-[1.08] md:text-5xl">Order on WhatsApp. It takes 10 seconds.</h2>
      <ol className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-base font-bold text-graphite sm:text-lg">
        <li><span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-signal text-sm text-white">1</span>Pick your kota or pap meal</li>
        <li><span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-signal text-sm text-white">2</span>Tap Order on WhatsApp</li>
        <li><span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-signal text-sm text-white">3</span>Send it, we confirm and you collect</li>
      </ol>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {KOTAS.map((k) => {
          const p = PHOTO[k.id]
          const shown = k.ingredients.slice(0, 4)
          return (
            <article key={k.id} className="flex flex-col overflow-hidden rounded-[2rem] border-4 border-ink bg-white">
              <div className="relative aspect-[4/3] bg-silver">
                {p ? <Image src={`/${p.file}`} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" /> : null}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="kicker text-chrome">{k.tag}</p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl">{k.name}</h3>
                  <p className="font-display text-2xl text-signal">{money(k.price)}</p>
                </div>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {shown.map((i) => <li key={i} className="rounded-full bg-steel px-3 py-1 text-xs font-bold text-graphite">{cap(i)}</li>)}
                  {k.ingredients.length > shown.length ? <li className="rounded-full bg-steel px-3 py-1 text-xs font-bold text-graphite">+{k.ingredients.length - shown.length} more</li> : null}
                </ul>
                <div className="mt-5 pt-1 sm:mt-auto">
                  <WhatsAppButton size="md" label="Order on WhatsApp" message={`Hi Kedi Kota, I would like to order a ${kotaLabel(k)} (${money(k.price)}) for collection.`} className="w-full justify-center" />
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <h3 className="mt-12 font-display text-3xl md:text-4xl">Pap meals</h3>
      <p className="mt-2 font-bold text-graphite">Hot pap with your choice of veg. Tell us which veg you want when WhatsApp opens. <Link href="/pap-meals" className="underline underline-offset-4">All about our pap meals</Link></p>
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {PAP_MEALS.map((m) => {
          const p = PAP_PHOTO[m.id]
          return (
            <article key={m.id} className="flex items-center gap-4 rounded-[2rem] border-4 border-ink bg-white p-3 pr-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-silver">
                <Image src={`/${p ? p.file : "kedi-kota-logo-circle.png"}`} alt={p ? p.alt : "Kedi Kota logo"} fill sizes="96px" className={p ? "object-cover" : "object-contain p-3"} />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-base font-extrabold leading-tight sm:text-lg">{m.name.replace("(choose 2 veg)", "").trim()}</h4>
                {m.name.includes("choose 2 veg") ? <p className="text-xs font-bold text-graphite">Choose 2 veg</p> : null}
                <p className="mt-1 font-display text-xl text-signal">{money(m.price)}</p>
              </div>
              <WhatsAppButton size="md" label="Order" message={`Hi Kedi Kota, I would like to order: ${m.name.replace("(choose 2 veg)", "").trim()} (${money(m.price)}) for collection. My veg choice: `} className="shrink-0" />
            </article>
          )
        })}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <LinkButton href="/menu" look="dark" size="md">Chips, sides and drinks</LinkButton>
        <UberEatsButton look="outline" size="md" label="Or order on Uber Eats" />
        <p className="text-sm font-bold text-graphite">Collect at {ADDRESS_LINE}. Open 7 days, 9am to 7pm.</p>
      </div>
    </section>
  )
}
