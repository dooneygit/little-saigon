import React from "react";
import Image from "next/image";
import PageShell from "../components/PageShell";
import PageHeader from "../components/PageHeader";
import Button from "../components/ui/Button";
import { site } from "../lib/site";

export const metadata = {
  title: "About Us | Little Saigon Nails & Spa Hamilton",
  description: "Get to know our family-owned Hamilton nail salon. At Little Saigon Nails & Spa, we prioritize cleanliness, comfort, and care in a welcoming spa environment.",
  keywords: [
    "family-owned nail salon", "clean nail salon Hamilton", "nail spa story",
    "best nail salon Hamilton", "about Little Saigon Nails", "Hamilton spa"
  ],
  openGraph: {
    title: "About Us | Little Saigon Nails & Spa Hamilton",
    description: "Discover the story and values behind our trusted Hamilton nail salon. Cleanliness, safety, and care come first.",
    url: "https://littlesaigonnails.com/about",
    siteName: "Little Saigon Nails & Spa",
    images: [{
      url: "https://littlesaigonnails.com/og-about.jpg",
      width: 1200,
      height: 630,
      alt: "About Little Saigon Nails team",
    }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Little Saigon Nails & Spa",
    description: "Learn more about Hamilton’s most trusted nail salon.",
    images: ["https://littlesaigonnails.com/og-about.jpg"],
  },
};

export default function About() {
  return (
    <PageShell>
      <PageHeader
        title="About us"
        intro="At Little Saigon Nails & Spa in Hamilton, Ontario, we’re more than just beauty — we’re family. As a family-owned and operated nail salon, we’re committed to creating a warm, welcoming environment where you can relax, recharge, and feel your best."
      />

      <div className="mx-auto w-full max-w-[920px] px-5 dsk:px-12">
        <Image
          src="/images/store.jpg"
          alt="The Little Saigon Nails & Spa storefront on Mall Rd, Hamilton"
          width={2174}
          height={1223}
          sizes="(min-width: 920px) 824px, 100vw"
          className="h-auto w-full"
        />
      </div>

      <section className="mx-auto flex max-w-[920px] flex-col gap-12 px-5 pt-22 dsk:px-12 dsk:pt-32">
        <div className="flex flex-col gap-6 text-[20px]">
          <h2 className="display-3">Clean, every single time</h2>
          <p>
            Our passion for hygiene, comfort, and care sets us apart. We use
            sterilized, single-use tools and maintain a clean, serene
            environment to ensure your safety. Our nail technicians are trained
            in the latest sanitation practices, so you can relax knowing we
            prioritize your health and happiness at every step.
          </p>
        </div>

        <div className="flex flex-col gap-6 text-[20px]">
          <h2 className="display-3">Everything we do</h2>
          <p>
            We proudly offer a full range of nail and beauty services for women,
            men, and kids — from classic and Shellac manicures to luxurious
            pedicures, nail cutting, sugar scrubs, paraffin wax treatments, and
            more.
          </p>
          <p>
            Enhance your nails with Bio Gel full sets, overlays, and custom
            designs like ombré, chrome, and French tips. Our professional waxing
            services include facial, arms, legs, Brazilian, and full body
            options — all in a clean, friendly setting.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[920px] px-5 pt-22 dsk:px-12 dsk:pt-32">
        <Image
          src="/images/french-tips.jpg"
          alt="French tip nails done at Little Saigon Nails & Spa"
          width={2268}
          height={2268}
          sizes="(min-width: 920px) 824px, 100vw"
          className="h-auto w-full"
        />
      </section>

      <section className="mx-auto flex max-w-[920px] flex-col items-center gap-8 px-5 pt-22 pb-22 text-center dsk:px-12 dsk:pt-32 dsk:pb-32">
        <p className="text-[24px] leading-[1.5]">
          We believe in celebrating life’s little moments — and helping you look
          and feel radiant while doing it. Whether it’s self-care or a special
          event, we treat every guest like family.
        </p>
        <Button href={site.bookingHref} variant="solid">
          Book a visit
        </Button>
      </section>
    </PageShell>
  );
}
