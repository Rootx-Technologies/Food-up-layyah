import type { Metadata } from "next";
import { MenuBrowser } from "@/components/MenuBrowser";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Menu",
  description: `Pizza, burgers, fast food, sides, and cafe drinks at ${site.name}.`,
};

export default function MenuPage() {
  return (
    <section className="container-site py-16 md:py-20">
      <SectionHeading
        eyebrow="The menu"
        title="Pizza, burgers, and more"
        body="Specialty pizzas, zinger burgers, sandwiches, fries, pasta, shakes, and cafe drinks — the Food Up lineup in Layyah."
      />
      <div className="mt-12">
        <MenuBrowser />
      </div>
      <p className="mt-16 max-w-2xl text-sm leading-6 text-muted">
        Prices and sizes follow today&apos;s board — confirm at the counter or
        call {site.phoneDisplay} for home delivery.
      </p>
    </section>
  );
}
