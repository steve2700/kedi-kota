import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { Faq } from "@/components/faq"
import { CtaBand } from "@/components/cta-band"
import { UberEatsButton, WhatsAppButton } from "@/components/buttons"
import { PAP_MEALS, MEAT_SIDES, VEG_SIDES, money } from "@/lib/menu"
import { ADDRESS_LINE, SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "What Is a Pap Meal? A Simple Guide to Pap, Mogodu and Hardbody Chicken",
  description: "A simple guide to pap meals in Kempton Park: what goes on a pap meal, what mogodu, hardbody chicken and chicken malana are, prices from R60, and how to order at Kedi Kota in Norkem Park.",
  alternates: { canonical: "/pap-meals-guide" },
}
const clean = (n: string) => n.replace("(choose 2 veg)", "").trim()
const faqs = [
  { q: "What is pap?", a: "Pap is soft maize meal porridge, a staple of South African meals. It is served hot with meat and veg on the side." },
  { q: "What is mogodu?", a: "Mogodu is tripe, cooked until tender and served with pap." },
  { q: "What is hardbody chicken?", a: "Hardbody is a firm, traditional-style chicken that is full of flavour." },
  { q: "How much is a pap meal?", a: "Pap meals start from R60 for pap with chicken malana. Pap with hardbody chicken, mogodu, trotters or hlogo is R80, and the mogodu, hlogo and hardbody mix is R110." },
  { q: "Where can I get a pap meal in Kempton Park?", a: `Kedi Kota serves pap meals at ${ADDRESS_LINE}. ${SITE.hours}.` },
]

export default function PapMealsGuide() {
  return (
    <>
      <PageHero crumbs={[{ name: "Pap meals", href: "/pap-meals" }, { name: "Guide", href: "/pap-meals-guide" }]} title="What is a pap meal?" mark={["pap"]}
        text="A simple guide to pap, mogodu, hardbody chicken and the other plates we serve at Kedi Kota in Norkem Park."
        image={{ src: "/kedi-kota-pap-mogodu-morogo-beetroot.jpg", alt: "Pap with mogodu, morogo and beetroot at Kedi Kota" }}>
        <WhatsAppButton size="md" label="Order on WhatsApp" message="Hi Kedi Kota, I would like to order a pap meal." />
        <UberEatsButton size="md" look="outlineLight" label="Uber Eats" />
      </PageHero>

      <article className="mx-auto max-w-3xl px-5 py-14 text-lg font-medium leading-relaxed text-graphite">
        <p>Pap is the heart of a South African plate. It is soft maize meal porridge, served hot with a meat and veg on the side, and it is what many of us grew up eating. At Kedi Kota in Norkem Park we are known for loaded kotas, but we also serve proper pap meals for the days you want a full plate.</p>

        <h2 className="mt-10 text-3xl text-ink md:text-4xl">What goes on a pap meal?</h2>
        <p className="mt-4">A pap meal is soft pap with a meat of your choice and veg on the side. Our veg include morogo, beetroot, coleslaw and atchaar. Tell us which veg you want when you order on WhatsApp.</p>

        <h2 className="mt-10 text-3xl text-ink md:text-4xl">Our pap meals</h2>
        <ul className="mt-4 divide-y-2 divide-ink/10 border-y-2 border-ink/10">
          {PAP_MEALS.map((m) => <li key={m.id} className="flex justify-between gap-4 py-3 font-bold text-ink"><span>{clean(m.name)}{m.name.includes("choose 2 veg") ? " (choose 2 veg)" : ""}</span><span className="text-signal">{money(m.price)}</span></li>)}
        </ul>
        <p className="mt-4">Hardbody is a firm, traditional-style chicken that is full of flavour. Mogodu is tripe, cooked until tender. See the full <Link href="/pap-meals" className="font-bold text-signal underline underline-offset-4">pap meal menu</Link> with photos.</p>

        <h2 className="mt-10 text-3xl text-ink md:text-4xl">Just want the meat?</h2>
        <p className="mt-4">Meat sides are {MEAT_SIDES.filter((m) => m.price === 65).length > 0 ? money(65) : ""} each, and chicken malana is {money(MEAT_SIDES.find((m) => m.id.includes("malana"))?.price ?? 40)}. Veg sides are {money(VEG_SIDES[0].price)} each, and extra pap is {money(VEG_SIDES.find((m) => m.name.toLowerCase().includes("pap"))?.price ?? 20)}.</p>

        <h2 className="mt-10 text-3xl text-ink md:text-4xl">How to order</h2>
        <p className="mt-4">Pick your meal, tap Order on WhatsApp and tell us your veg. Collect it hot from {ADDRESS_LINE}, or find us on Uber Eats. We are open 7 days, 9am to 7pm. Prefer a kota? See our <Link href="/menu" className="font-bold text-signal underline underline-offset-4">kota menu</Link>.</p>
      </article>

      <section className="mx-auto max-w-4xl px-5 pb-16">
        <h2 className="mb-8 text-3xl md:text-4xl">Pap meal questions</h2>
        <Faq items={faqs} />
      </section>
      <CtaBand text="Pick your pap meal, send it on WhatsApp and collect it hot." />
    </>
  )
}
