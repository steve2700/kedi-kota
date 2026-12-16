import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { Faq } from "@/components/faq"
import { CtaBand } from "@/components/cta-band"
import { UberEatsButton, WhatsAppButton } from "@/components/buttons"
import { PAP_PHOTO } from "@/components/quick-order"
import { PAP_MEALS, MEAT_SIDES, VEG_SIDES, money } from "@/lib/menu"
import { ADDRESS_LINE, SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Pap Meals in Kempton Park: Mogodu, Hardbody Chicken, Hlogo and More",
  description: "Pap meals at Kedi Kota in Norkem Park, Kempton Park: pap with hardbody chicken, mogodu, trotters, hlogo or chicken malana from R60. Collect or order on WhatsApp or Uber Eats.",
  alternates: { canonical: "/pap-meals" },
}

const clean = (n: string) => n.replace("(choose 2 veg)", "").trim()
const BLURB: Record<string, string> = {
  "pap-hardbody": "Hardbody chicken on soft pap, with veg on the side.",
  "pap-mogodu": "Mogodu on soft pap, with veg on the side.",
  "pap-trotters": "Trotters on soft pap, with veg on the side.",
  "pap-hlogo": "Hlogo on soft pap, with veg on the side.",
  "pap-mix": "A mix of mogodu, hlogo and hardbody on soft pap. You choose 2 veg.",
  "pap-chicken-malana": "Chicken malana on soft pap, with veg on the side.",
}
const faqs = [
  { q: "What pap meals do you have?", a: "We serve pap with hardbody chicken, mogodu, trotters or hlogo for R80, a mogodu, hlogo and hardbody mix for R110, and pap with chicken malana for R60." },
  { q: "What is mogodu?", a: "Mogodu is tripe, cooked until tender and served with pap. It is a much-loved South African traditional dish." },
  { q: "What is hardbody chicken?", a: "Hardbody chicken is a firm, traditional-style chicken that is full of flavour. At Kedi Kota it is served on pap with veg." },
  { q: "What is chicken malana?", a: "Chicken malana is a traditional chicken dish served on pap. Ask us on WhatsApp if you would like to know more before you order." },
  { q: "Which veg can I get with my pap meal?", a: "We serve morogo, beetroot, coleslaw and atchaar. Tell us which veg you would like when you order on WhatsApp. On the mix you choose 2 veg." },
  { q: "Can I order just the meat, without pap?", a: "Yes. Meat sides are R65 each (chicken malana R40). Extra pap is R20 and veg sides are R15 each." },
  { q: "Can I collect my pap meal?", a: `Yes. Collect from ${ADDRESS_LINE}. ${SITE.hours}.` },
  { q: "Can I order pap meals on Uber Eats?", a: "We are on Uber Eats, but the items and prices shown there can differ from our own menu. Order on WhatsApp for our menu prices." },
]

export default function PapMealsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Pap meals", href: "/pap-meals" }]} title="Pap meals in Kempton Park" mark={["Pap"]}
        text="Hot pap with mogodu, hardbody chicken, trotters, hlogo or chicken malana, from R60. Made at Kedi Kota in Norkem Park."
        image={{ src: "/kedi-kota-pap-hardbody-chicken-coleslaw-morogo.jpg", alt: "Pap with hardbody chicken, coleslaw and morogo at Kedi Kota" }}>
        <WhatsAppButton size="md" label="Order on WhatsApp" message="Hi Kedi Kota, I would like to order a pap meal." />
        <UberEatsButton size="md" look="outlineLight" label="Uber Eats" />
      </PageHero>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="text-3xl md:text-4xl">More than a kota</h2>
        <p className="mt-4 text-lg font-medium leading-relaxed text-graphite">
          Kedi Kota is known for loaded kotas, but we also serve proper pap meals for the days you want a plate. Pick your meat, add your veg, and collect it hot at {ADDRESS_LINE}. We are open 7 days, 9am to 7pm.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14" aria-label="Pap meals menu">
        <h2 className="text-3xl md:text-4xl">Pap meal menu</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {PAP_MEALS.map((m) => {
            const p = PAP_PHOTO[m.id]
            return (
              <article key={m.id} className="flex items-center gap-4 rounded-[2rem] border-4 border-ink bg-white p-3 pr-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-silver">
                  <Image src={`/${p ? p.file : "kedi-kota-logo-circle.png"}`} alt={p ? p.alt : "Kedi Kota logo"} fill sizes="96px" className={p ? "object-cover" : "object-contain p-3"} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-extrabold leading-tight sm:text-lg">{clean(m.name)}</h3>
                  <p className="mt-1 text-sm font-medium text-graphite">{BLURB[m.id]}</p>
                  <p className="mt-1 font-display text-xl text-signal">{money(m.price)}</p>
                </div>
                <WhatsAppButton size="md" label="Order" message={`Hi Kedi Kota, I would like to order: ${clean(m.name)} (${money(m.price)}) for collection. My veg choice: `} className="shrink-0" />
              </article>
            )
          })}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl">Meat sides</h2>
            <ul className="mt-4 divide-y-2 divide-ink/10 border-y-2 border-ink/10">
              {MEAT_SIDES.map((m) => <li key={m.id} className="flex justify-between py-3 text-lg font-bold"><span>{m.name}</span><span className="text-signal">{money(m.price)}</span></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">Veg and extra pap</h2>
            <ul className="mt-4 divide-y-2 divide-ink/10 border-y-2 border-ink/10">
              {VEG_SIDES.map((m) => <li key={m.id} className="flex justify-between py-3 text-lg font-bold"><span>{m.name}</span><span className="text-signal">{money(m.price)}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <p className="mx-auto max-w-5xl px-5 pb-10 text-lg font-medium text-graphite">New to pap meals? Read our <Link href="/pap-meals-guide" className="font-bold text-signal underline underline-offset-4">simple guide to pap, mogodu and hardbody chicken</Link>, or see <Link href="/kota-prices-kempton-park" className="font-bold text-signal underline underline-offset-4">kota prices</Link>.</p>

      <section className="mx-auto max-w-4xl px-5 pb-16">
        <h2 className="mb-8 text-3xl md:text-4xl">Pap meal questions</h2>
        <Faq items={faqs} />
      </section>
      <CtaBand text="Pick your pap meal, send it on WhatsApp and collect it hot." />
    </>
  )
}
