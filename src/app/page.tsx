import { Coffee, MapPin, Clock } from "lucide-react";
import { HeronMark } from "@/components/heron/heron-mark";
import { SiteHeader } from "@/components/heron/site-header";

const drinks = [
  { name: "Espresso", price: "$3", note: "Short and strong." },
  { name: "Americano", price: "$3.50", note: "Espresso, hot water." },
  { name: "Flat white", price: "$4.50", note: "Silky milk, two shots." },
  { name: "Cappuccino", price: "$4", note: "Foam on top." },
  { name: "Latte", price: "$4.50", note: "Milk-forward, smooth." },
  { name: "Cold brew", price: "$4", note: "Slow-steeped, 18 hours." },
  { name: "Mocha", price: "$5", note: "Chocolate and espresso." },
  { name: "Matcha latte", price: "$5", note: "Earthy, creamy." },
];

const pastries = [
  { name: "Butter croissant", price: "$3.50" },
  { name: "Almond croissant", price: "$4" },
  { name: "Blueberry muffin", price: "$3" },
  { name: "Banana bread", price: "$3.50" },
  { name: "Chocolate chip cookie", price: "$2.50" },
];

const hours = [
  { day: "Monday – Friday", time: "7:00 am – 6:00 pm" },
  { day: "Saturday", time: "8:00 am – 5:00 pm" },
  { day: "Sunday", time: "8:00 am – 3:00 pm" },
];

export default function Home() {
  return (
    <div id="top" className="min-h-full bg-mist text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-mist"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <section className="relative isolate overflow-hidden bg-mist">
          <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-32 pb-16 sm:pt-36 lg:pt-40 lg:pb-20">
            <div className="max-w-3xl">
              <h1 className="rise text-balance font-display text-[clamp(2rem,10.5vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-ink">
                Slow mornings.
                <br />
                Good coffee.
              </h1>
              <p className="rise rise-1 mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink/75">
                Heron is a small coffee shop. We roast in small batches, pull
                every shot by hand, and keep the room quiet enough to read in.
              </p>
              <div className="rise rise-2 mt-8 flex flex-wrap items-center gap-3">
                <a href="#menu" className="btn btn-primary">
                  See the menu
                </a>
                <a href="#visit" className="btn btn-secondary">
                  Visit us
                </a>
              </div>
              <p className="rise rise-2 mt-4 text-sm text-muted-foreground">
                124 Linden Street · Open daily · Beans roasted weekly.
              </p>
            </div>
          </div>
        </section>

        <section id="menu" className="bg-mist py-20 sm:py-24">
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="max-w-xl text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-ink sm:text-5xl sm:leading-[1.12]">
                The menu
              </h2>
              <p className="max-w-md text-pretty text-[17px] leading-relaxed text-muted-foreground">
                Coffee and a few things to eat. Prices in USD. Ask about
                oat, almond, or whole milk.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                  Drinks
                </h3>
                <ul className="mt-4 divide-y divide-ink/8 rounded-2xl border border-ink/10 bg-white">
                  {drinks.map((d) => (
                    <li
                      key={d.name}
                      className="flex items-start justify-between gap-4 px-5 py-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-ink">{d.name}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {d.note}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-ink tabular-nums">
                        {d.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                  Pastries
                </h3>
                <ul className="mt-4 divide-y divide-ink/8 rounded-2xl border border-ink/10 bg-white">
                  {pastries.map((p) => (
                    <li
                      key={p.name}
                      className="flex items-center justify-between gap-4 px-5 py-4"
                    >
                      <p className="text-sm font-medium text-ink">{p.name}</p>
                      <span className="text-sm font-medium text-ink tabular-nums">
                        {p.price}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted-foreground">
                  Pastries baked each morning. Gone when they are gone.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <h2 className="text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-ink sm:text-5xl sm:leading-[1.12]">
                About Heron
              </h2>
              <p className="mt-4 max-w-lg text-pretty text-[17px] leading-relaxed text-muted-foreground">
                We opened in 2024 with one espresso machine and a lot of
                patience. The beans come from two small farms we visit each
                year. We roast on Tuesdays and serve the rest of the week.
              </p>
              <p className="mt-4 max-w-lg text-pretty text-[17px] leading-relaxed text-muted-foreground">
                The name comes from the heron that visits the river behind the
                shop. It shows up most mornings. We like the company.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-ink/10 bg-mist p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-pine text-mist">
                    <Coffee className="size-5" aria-hidden="true" />
                  </span>
                  <p className="font-display text-lg font-semibold text-ink">
                    Roasted on Tuesdays
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Fresh bags of whole bean are on the shelf from Wednesday.
                  Ask for a grind for your brewer.
                </p>
                <ul className="mt-6 flex flex-col gap-2 text-sm text-ink/80">
                  <li>Single origin, light to medium roast</li>
                  <li>Whole bean and ground, 250 g and 500 g</li>
                  <li>Subscriptions available in shop</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          id="visit"
          className="border-y border-ink/8 bg-white py-20 sm:py-28"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <h2 className="max-w-xl text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-ink sm:text-5xl sm:leading-[1.12]">
              Visit
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-ink/10 bg-mist p-6">
                <div className="flex items-center gap-2 text-pine">
                  <MapPin className="size-4" aria-hidden="true" />
                  <p className="text-sm font-medium">Address</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  124 Linden Street
                  <br />
                  Riverside, CA 92501
                </p>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-mist p-6">
                <div className="flex items-center gap-2 text-pine">
                  <Clock className="size-4" aria-hidden="true" />
                  <p className="text-sm font-medium">Hours</p>
                </div>
                <ul className="mt-3 flex flex-col gap-1 text-sm text-ink/80">
                  {hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4">
                      <span>{h.day}</span>
                      <span className="tabular-nums">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-mist p-6">
                <p className="text-sm font-medium text-pine">Contact</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  hello@heron.coffee
                  <br />
                  (951) 555-0142
                </p>
                <p className="mt-3 text-xs text-muted-foreground">
                  No reservations. Walk in.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="start" className="bg-pine text-mist">
          <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-28">
            <div className="max-w-2xl">
              <h2 className="text-balance font-display text-[clamp(1.5rem,7.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.03em] text-mist sm:text-5xl sm:leading-[1.12]">
                Come say hi
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-mist/75">
                Bring a book or a friend. The wifi is fine but the coffee is
                better.
              </p>
            </div>
          </div>

          <footer className="border-t border-white/10">
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <a
                  href="#top"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg text-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist"
                >
                  <HeronMark className="size-7" />
                  <span className="font-display text-2xl leading-none font-semibold tracking-[-0.03em]">
                    Heron
                  </span>
                </a>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist/65">
                  Small batch coffee, roasted on Tuesdays, served all week.
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-mist">Menu</p>
                <ul className="mt-2 flex flex-col">
                  {["Drinks", "Pastries", "Whole bean"].map((label) => (
                    <li key={label}>
                      <a
                        href="#menu"
                        className="inline-flex min-h-11 items-center text-sm text-mist/70 transition-colors duration-150 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-sm font-medium text-mist">Visit</p>
                <ul className="mt-2 flex flex-col">
                  {["Hours", "Location", "Contact"].map((label) => (
                    <li key={label}>
                      <a
                        href="#visit"
                        className="inline-flex min-h-11 items-center text-sm text-mist/70 transition-colors duration-150 hover:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10">
              <div className="mx-auto flex w-full max-w-6xl justify-end px-6 py-6 text-xs text-mist/60">
                <p>Made by crxsh</p>
              </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
