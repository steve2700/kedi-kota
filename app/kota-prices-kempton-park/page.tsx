import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { Faq } from "@/components/faq"
import { CtaBand } from "@/components/cta-band"
import { UberEatsButton, WhatsAppButton } from "@/components/buttons"
import { KOTAS, SIDES, EXTRAS, DRINKS, DRINK_SIZE, KOTA_FROM, kotaLabel, money, cap } from "@/lib/menu"
import { ADDRESS_LINE, SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Kota Prices in Kempton Park: How Much Is a Kota?",
  description: `How much is a kota? Kedi Kota in Norkem Park, Kempton Park has kotas from R${KOTA_FROM}. See every kota price, what is on each one, plus chips, extras and cold drinks.`,
  alternates: { canonical: "/kota-prices-kempton-park" },
}
const faqs = [
  { q: "How much is a kota?", a: `Kotas at Kedi Kota start from R${KOTA_FROM}. ${KOTAS.map((k) => `${k.name} is ${money(k.price)}`).join(", ")}.` },
  { q: "What is a kota?", a: "A kota, also called a quarter, is a hollowed quarter loaf of bread filled with chips and fillings. It is a South African street food favourite." },
  { q: "How much are chips and cold drinks?", a: `Cup chips are ${money(SIDES[0].price)} and box chips are ${money(SIDES[1].price)}. Cold drinks are ${money(DRINKS[0].price)} (${DRINK_SIZE}).` },
  { q: "Where can I buy a kota in Kempton Park?", a: `Kedi Kota is at ${ADDRESS_LINE}. ${SITE.hours}. You can collect, order on WhatsApp or order on Uber Eats.` },
]

export default function KotaPrices() {
  return (
    <>
      <PageHero crumbs={[{ name: "Kota prices", href: "/kota-prices-kempton-park" }]} title="Kota prices in Kempton Park" mark={["prices"]}
        text={`How much is a kota? Kedi Kota kotas start from R${KOTA_FROM}. Here is every price, and what is on each kota.`}
        image={{ src: "/kedi-kota-tall-loaded-kota-vienna-cheese-egg.jpg", alt: "Tall loaded Kedi Kota kota with cheese and egg" }}>
        <WhatsAppButton size="md" label="Order on WhatsApp" message="Hi Kedi Kota, I would like to order a kota." />
        <UberEatsButton size="md" look="outlineLight" label="Uber Eats" />
      </PageHero>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="text-3xl md:text-4xl">Kota menu and prices</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {KOTAS.map((k) => (
            <article key={k.id} className="rounded-[2rem] border-4 border-ink bg-white p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl">{kotaLabel(k)}</h3>
                <p className="font-display text-2xl text-signal">{money(k.price)}</p>
              </div>
              <p className="mt-3 text-base font-medium text-graphite">{cap(k.ingredients.join(", "))}.</p>
              <div className="mt-4"><WhatsAppButton size="md" label="Order on WhatsApp" message={`Hi Kedi Kota, I would like to order a ${kotaLabel(k)} (${money(k.price)}) for collection.`} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14">
        <div className="grid gap-8 md:grid-cols-3">
          {[["Chips and snacks", SIDES], ["Extras", EXTRAS], [`Cold drinks (${DRINK_SIZE})`, DRINKS]].map(([title, list]) => (
            <div key={title as string}>
              <h2 className="text-2xl">{title as string}</h2>
              <ul className="mt-3 divide-y-2 divide-ink/10 border-y-2 border-ink/10">
                {(list as typeof SIDES).map((s) => <li key={s.id} className="flex justify-between py-2.5 text-lg font-bold"><span>{s.name}</span><span className="text-signal">{money(s.price)}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-lg font-medium text-graphite">Looking for a full plate? See our <Link href="/pap-meals" className="font-bold text-signal underline underline-offset-4">pap meals</Link>, or the <Link href="/menu" className="font-bold text-signal underline underline-offset-4">full menu</Link>.</p>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-16">
        <h2 className="mb-8 text-3xl md:text-4xl">Kota price questions</h2>
        <Faq items={faqs} />
      </section>
      <CtaBand />
    </>
  )
}
