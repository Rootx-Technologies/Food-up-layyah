import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { images, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} — pizza, fast food, and cafe in Layyah.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="container-site grid gap-12 py-16 md:grid-cols-2 md:items-end md:py-20">
        <div>
          <p className="eyebrow">About Food Up</p>
          <h1 className="mt-4 font-serif text-[2.8rem] leading-[1.08] tracking-[-0.03em] md:text-[4rem]">
            Layyah&apos;s pizza and fast-food cafe.
          </h1>
        </div>
        <p className="max-w-md text-[1.08rem] leading-8 text-muted">
          FoodUp is one of the favourite food spots in Layyah for youngsters and
          families — known for specialty pizzas, burgers, sandwiches, fries, and
          shakes in a modern cafe setting near Main Gate.
        </p>
      </section>

      <section className="container-site pb-8">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[1.75rem] bg-cream md:aspect-[16/7]">
          <Image
            src={images.pizza}
            alt="Pizza at Food Up Layyah"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </section>

      <section className="container-site grid gap-16 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-24">
        <div>
          <p className="text-3xl font-semibold tracking-wide">FoodUp Pizza, Fastfood and Cafe</p>
          <p className="mt-4 text-sm tracking-[0.16em] uppercase text-gold-deep">
            {site.subtitle}
          </p>
        </div>
        <div className="space-y-6 text-[1.05rem] leading-8 text-muted">
          <p>
            The shop has been renovated with vibrant colours, modern signage, and
            a welcoming interior — urban chic with cozy seating and contemporary
            decor. It is as much a place to hang out as it is to eat.
          </p>
          <p>
            Pizza is the specialty: classic flavours, chicken tikka, supreme, and
            creative combinations on a well-baked crust with fresh toppings and
            generous cheese. Beyond pizza, the menu covers zinger and beef
            burgers, club sandwiches, crispy fries, pasta, salads, milkshakes,
            and tea and coffee.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-cream/80">
        <div className="container-site grid gap-10 py-16 md:grid-cols-3">
          {[
            [
              "Hours that fit the evening",
              "Open from 11am daily, late on most nights. Closed every Friday — plan ahead for the weekend.",
            ],
            [
              "Home delivery",
              "Order by phone or WhatsApp for delivery in Layyah. Call 0300 6764618.",
            ],
            [
              "Affordable portions",
              "Good taste, cooperative staff, and prices that match the quality — a regular stop for pizza lovers.",
            ],
          ].map(([title, body]) => (
            <article key={title}>
              <h2 className="font-serif text-2xl">{title}</h2>
              <p className="mt-3 leading-7 text-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-site py-20">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl md:text-4xl">See what is on the menu.</h2>
          <p className="mt-4 leading-8 text-muted">
            Pizza, burgers, fast food, sides, and cafe drinks — all in one place.
          </p>
          <Link
            href="/menu"
            className="mt-8 inline-flex rounded-full bg-gold px-6 py-3 text-paper hover:bg-gold-deep"
          >
            See the menu
          </Link>
        </div>
      </section>
    </>
  );
}
