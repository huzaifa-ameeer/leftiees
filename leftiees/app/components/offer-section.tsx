type Offer = {
  title: string;
  body: string;
  icon: React.ReactNode;
};

const OFFERS: Offer[] = [
  {
    title: "Limited runs",
    body: "Every drop is a small batch of one-off pieces. Once it sells out, it doesn't come back.",
    icon: <StackIcon />,
  },
  {
    title: "Hand-picked denim",
    body: "Leftover stock from labels you know, rescued and checked piece by piece before it ships.",
    icon: <TagIcon />,
  },
  {
    title: "Honest prices",
    body: "Rescued stock means fair pricing — real quality denim without the full-retail markup.",
    icon: <PriceIcon />,
  },
  {
    title: "Fast delivery",
    body: "Quick dispatch and reliable delivery, so your next pair reaches you without the wait.",
    icon: <TruckIcon />,
  },
];

export default function OfferSection({ className }: { className?: string }) {
  return (
    <section aria-labelledby="offer-heading" className={className}>
      <div className="mb-8 flex flex-col gap-2">
        <h2
          id="offer-heading"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          What we offer
        </h2>
        <p className="max-w-prose text-zinc-600">
          A small denim label built around limited runs, honest quality, and
          less waste.
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {OFFERS.map((offer) => (
          <li
            key={offer.title}
            className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-white p-6 transition-colors hover:border-denim/40"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-denim/10 text-denim">
              {offer.icon}
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-base font-semibold tracking-tight">
                {offer.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600">
                {offer.body}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StackIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M20.6 13.4 12 22l-9-9V4a1 1 0 0 1 1-1h9l7.6 7.6a2 2 0 0 1 0 2.8Z" />
      <circle cx="7.5" cy="7.5" r="1.3" />
    </svg>
  );
}

function PriceIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10" />
      <path d="M15 9.2c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.1 0 2.7 6 1.5 6 4.2 0 1.2-1.3 2.1-3 2.1-1.3 0-2.4-.5-3-1.5" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M3 6h11v10H3z" />
      <path d="M14 9h4l3 3v4h-7z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
    </svg>
  );
}
