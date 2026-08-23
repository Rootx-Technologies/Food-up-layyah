import type { Metadata } from "next";
import { site, weeklyHours } from "@/lib/content";

export const metadata: Metadata = {
  title: "Visit",
  description: `Hours, map, and reviews for ${site.name}.`,
};

export default function VisitPage() {
  return (
    <section className="container-site py-16 md:py-20">
      <p className="eyebrow">Visit</p>
      <h1 className="mt-4 max-w-3xl font-serif text-[2.8rem] leading-[1.08] tracking-[-0.03em] md:text-[4rem]">
        Hours, map, and reviews.
      </h1>
      <p className="mt-6 max-w-xl text-[1.08rem] leading-8 text-muted">
        {site.hoursSummary}. Home delivery available. Find us at Main Gate,
        Layyah — opposite Girls Degree College on Kacheri Road.
      </p>

      <div className="mt-12 overflow-hidden rounded-[1.5rem] border border-line">
        <iframe
          title={`Google Maps listing for ${site.name}`}
          src={site.mapsEmbed}
          className="h-[360px] w-full md:h-[440px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl">Hours</h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {weeklyHours.map(({ day, hours }) => (
              <li
                key={day}
                className="flex items-center justify-between py-3 text-[0.98rem]"
              >
                <span>{day}</span>
                <span className={hours === "Closed" ? "text-gold-deep" : "text-muted"}>
                  {hours}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-2 text-[0.98rem] leading-7 text-muted">
            <p>
              <span className="text-ink">Address · </span>
              {site.addressLine}, {site.city}, {site.province} {site.postalCode}
            </p>
            <p>
              <span className="text-ink">Phone · </span>
              <a href={`tel:${site.phoneTel}`} className="hover:text-gold-deep">
                {site.phoneDisplay}
              </a>
            </p>
            <p>
              <span className="text-ink">Rating · </span>
              {site.rating} stars ({site.reviewCount}+ reviews on Google)
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-gold px-6 py-3 text-paper hover:bg-gold-deep"
            >
              Open in Google Maps
            </a>
            <a
              href={site.reviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-6 py-3 hover:border-gold"
            >
              Google reviews
            </a>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-line bg-cream/60 p-6 md:p-8">
          <h2 className="font-serif text-3xl">Order for delivery</h2>
          <p className="mt-3 leading-7 text-muted">
            Walk in during opening hours, or use the green WhatsApp button at the
            bottom of the page to place an order for home delivery.
          </p>
          <p className="mt-6 text-[0.98rem] leading-7 text-muted">
            Call or WhatsApp {site.phoneDisplay}. Closed every Friday — order
            ahead on Thursday if you need pizza for the weekend.
          </p>
        </div>
      </div>
    </section>
  );
}
