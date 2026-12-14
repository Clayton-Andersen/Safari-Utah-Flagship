import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Accordion from "@/components/shared/Accordion";

export const metadata: Metadata = {
  title: "Antelope Island Tour FAQ",
  description:
    "Frequently asked questions about Safari Utah private, sunset, and small-group Antelope Island wildlife tours from Salt Lake City.",
  alternates: {
    canonical: "/faq",
  },
};

const faqItems = [
  {
    question: "Where do we meet?",
    answer:
      "Pickup is arranged with your guide. Most guests are collected from their Salt Lake City accommodation near downtown, or from a pre-agreed location with free day parking.",
  },
  {
    question: "How long is the tour?",
    answer:
      "The private and small-group day tours are approximately 4.5 hours from pickup to drop-off. The private sunset and small-group sunset tours run approximately 4.5 to 5 hours from pickup to drop-off.",
  },
  {
    question: "What wildlife will we see?",
    answer:
      "Bison are reliably present. Pronghorn, mule deer, coyotes, and seasonal birdlife such as American avocets, hawks, owls, and various shorebirds are commonly observed, but wildlife is never guaranteed.",
  },
  {
    question: "Is the tour suitable for children or older adults?",
    answer:
      "Yes. Most of the experience is vehicle-based with optional short, easy walks when conditions allow. Youth must travel with an adult, and guests are responsible for providing any legally required child seats or boosters.",
  },
  {
    question: "What’s included?",
    answer:
      "Guiding, transportation, Salt Lake City area pickup and drop-off, Antelope Island entrance fees, wildlife viewing, scenic stops, and time for photos and interpretation.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring water, snacks, binoculars and a camera if you have them, plus comfortable weather-appropriate clothing and shoes suitable for light walking.",
  },
  {
    question: "What’s the group size?",
    answer:
      "Private tours are for your group only, typically 1 to 4 guests. Small-group tours are shared experiences with capped group sizes for calmer, more comfortable wildlife viewing.",
  },
  {
    question: "What small-group tours are available?",
    answer:
      "Safari Utah offers a small-group day tour and a small-group sunset tour. These shared public tours use per-person pricing and capped group sizes while keeping the experience calm, wildlife-focused, and personal in feel.",
  },
  {
    question: "Can I book a small-group tour as a solo traveler?",
    answer:
      "Yes. Solo travelers are welcome to join a shared departure once at least two guests are already booked. A single traveler cannot open a new shared departure on their own. If a departure has not met the two-guest minimum yet, check back as the date approaches or contact us for current availability.",
  },
  {
    question: "Why book directly with Safari Utah?",
    answer:
      "Booking directly lets you see the current Safari Utah tour lineup in one place, reserve through secure Bókun checkout, and communicate directly with the local guides who operate the experience.",
  },
  {
    question: "Can I purchase a Safari Utah tour as a gift?",
    answer:
      'Yes. Safari Utah offers gift purchase options for all four Antelope Island experiences: private and small-group day and sunset tours. On the tour page, choose the experience and select "Gift This Experience."',
  },
  {
    question: "Do I need to choose a date when purchasing a gift?",
    answer:
      "No. You can purchase a gift experience without selecting a tour date. The recipient chooses their preferred date when they are ready to book, subject to availability. A voucher does not reserve a departure.",
  },
  {
    question: "How does someone redeem their gift experience?",
    answer:
      "The recipient chooses the corresponding experience and an available departure on SafariUtah.com, then applies the gift card code in the Gift Card field at Bókun checkout. Redemption is subject to the experience and categories included on that gift.",
  },
  {
    question: "What if I need to cancel a tour booked with a gift voucher?",
    answer:
      "Once a gift voucher is redeemed for a scheduled tour, Safari Utah’s standard cancellation and refund policy applies. Cancel at least 24 hours before the scheduled start time for a full refund. Cancellations less than 24 hours before the start time are non-refundable. All times are local to the tour. Any monetary refund goes to the original payer via their original payment method, not to the gift recipient.",
  },
  {
    question: "When do gift experiences expire?",
    answer:
      "The gift's validity period and expiration details are shown in the purchase and gift terms. Please check those details before completing checkout.",
  },
  {
    question: "What if the weather changes?",
    answer:
      "Weather on Antelope Island rarely prevents a quality experience. If conditions affect safety or visibility, Safari Utah may cancel and issue a full refund or offer an alternative date.",
  },
  {
    question: "How close can we get to wildlife?",
    answer:
      "Viewing follows ethical wildlife guidelines. Most encounters are enjoyed from the vehicle while maintaining comfort and safety for both guests and animals.",
  },
  {
    question: "Is there walking involved?",
    answer:
      "Light walking may be included when conditions allow, but most wildlife viewing is done from the vehicle.",
  },
  {
    question: "Are restrooms available?",
    answer:
      "Restrooms are available at several stops on Antelope Island during the tour.",
  },
];

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Section
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Answers to common questions about pickup, timing, wildlife, group size, gift experiences, booking directly, and what to expect on Antelope Island."
      >
        <div className="max-w-3xl">
          <Accordion items={faqItems} />
          <div className="mt-8 rounded-2xl border border-sand/20 bg-sand/[0.06] p-5 text-sm leading-7 text-sand/80">
            <p className="font-semibold text-bone">Ready to choose a tour?</p>
            <p className="mt-2">
              Compare private and small-group Antelope Island tours, then book
              directly through Safari Utah.
            </p>
            <Link
              href="/tours/antelope-island#choose-your-tour"
              className="mt-4 inline-flex rounded-full bg-sand px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-night transition hover:bg-bone"
            >
              Compare and Book Tours
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
