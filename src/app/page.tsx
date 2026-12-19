import { Clock, Coffee, Mail, MapPin } from "lucide-react";
import { HeronMark } from "@/components/heron/heron-mark";
import { MorningWindow } from "@/components/heron/morning-window";
import { SiteHeader } from "@/components/heron/site-header";

const drinks = [
  { name: "Espresso", price: "$3", note: "Short and strong." },
  { name: "Americano", price: "$3.50", note: "Espresso and hot water." },
  { name: "Flat white", price: "$4.50", note: "Silky milk, two shots." },
  { name: "Cappuccino", price: "$4", note: "Foam on top." },
  { name: "Latte", price: "$4.50", note: "Milk-forward and smooth." },
  { name: "Cold brew", price: "$4", note: "Slow-steeped for 18 hours." },
  { name: "Mocha", price: "$5", note: "Chocolate and espresso." },
  { name: "Matcha latte", price: "$5", note: "Earthy and creamy." },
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

const facts = [
  { label: "Roast", value: "Light to medium" },
  { label: "Format", value: "Whole bean or ground" },
  { label: "Sizes", value: "250 g and 500 g" },
  { label: "Subscriptions", value: "Available in shop" },
];

export default function Home() {
  return (
    <div id="top" className="min-h-full bg-mist text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <section className="relative isolate overflow-hidden bg-mist">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-28 pb-16 sm:pt-32 lg:min-h-[92svh] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-36 lg:pb-24">
            <div>
              <h1 className="rise text-balance font-display text-[clamp(2.6rem,6.2vw,4.6rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-ink">
                Slow mornings.
                <br />
                Good coffee.
              </h1>
              <p className="rise rise-1 mt-6 max-w-lg text-pretty text-lg leading-relaxed text-ink/80">
                Heron is a small coffee shop by the river. We roast in small
                batches on Tuesdays, pull every shot by hand, and keep the room
                quiet enough to read in.
              </p>
              <div className="rise rise-2 mt-8 flex flex-wrap items-center gap-3">
                <a href="#menu" className="btn btn-primary">
                  See the menu
                </a>
                <a href="#visit" className="btn btn-secondary">
                  Visit us
                </a>
              </div>
              <p className="rise rise-2 mt-6 text-sm leading-relaxed text-muted-foreground">
                124 Linden Street, Riverside
                <br />
                Open daily from 7 am
              </p>
            </div>

            <MorningWindow className="rise rise-3 w-full max-w-[28rem] justify-self-center lg:justify-self-end" />
          </div>
        </section>

        <section id="menu" className="scroll-mt-6 bg-white py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="text-balance font-display text-[clamp(1.875rem,4.5vw,3rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
                The menu
              </h2>
              <p className="max-w-md text-pretty text-[17px] leading-relaxed text-muted-foreground">
                Coffee and a few things to eat. Prices in USD. Oat, almond, and
                whole milk are available.
              </p>
            </div>

            <div className="mt-12 overflow-hidden rounded-[24px] border border-ink/10 bg-mist/60">
              <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="p-6 sm:p-9">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                    Drinks
                  </h3>
                  <ul className="mt-4 flex flex-col">
                    {drinks.map((drink) => (
                      <li
                        key={drink.name}
                        className="flex items-baseline gap-3 py-3"
                      >
                        <div className="min-w-0">
                          <p className="text-base font-medium text-ink">
                            {drink.name}
                          </p>
                          <p className="mt-0.5 text-sm leading-snug text-muted-foreground">
                            {drink.note}
                          </p>
                        </div>
                        <span
                          className="hidden min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-ink/25 sm:block"
                          aria-hidden="true"
                        />
                        <span className="ml-auto text-base font-medium text-ink tabular-nums">
                          {drink.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-ink/10 p-6 sm:p-9 lg:border-t-0 lg:border-l">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                    Pastries
                  </h3>
                  <ul className="mt-4 flex flex-col">
                    {pastries.map((pastry) => (
                      <li
                        key={pastry.name}
                        className="flex items-baseline gap-3 py-3"
                      >
                        <p className="text-base font-medium text-ink">
                          {pastry.name}
                        </p>
                        <span
                          className="hidden min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-ink/25 sm:block"
                          aria-hidden="true"
                        />
                        <span className="ml-auto text-base font-medium text-ink tabular-nums">
                          {pastry.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    Baked each morning. Gone when they are gone.
                  </p>

                  <div className="mt-8 border-t border-ink/10 pt-6">
                    <p className="text-base font-medium text-ink">Whole bean</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      Bags of the Tuesday roast are on the shelf from Wednesday.
                      Ask for a grind for your brewer.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-6 bg-mist py-20 sm:py-28">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="text-balance font-display text-[clamp(1.875rem,4.5vw,3rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
                About Heron
              </h2>
              <p className="mt-5 max-w-[62ch] text-pretty text-[17px] leading-relaxed text-ink/80">
                We opened in 2024 with one espresso machine and a lot of
                patience. The beans come from two small farms we visit each
                year. We roast on Tuesdays and serve the rest of the week.
              </p>
              <p className="mt-4 max-w-[62ch] text-pretty text-[17px] leading-relaxed text-ink/80">
                The name comes from the heron that visits the river behind the
                shop. It shows up most mornings. We like the company.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[20px] border border-ink/10 bg-white p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-pine text-mist">
                    <Coffee className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl leading-tight tracking-[-0.02em] text-ink">
                    Roasted on Tuesdays
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Fresh bags of whole bean are on the shelf from Wednesday. Ask
                  for a grind for your brewer.
                </p>
                <dl className="mt-6 divide-y divide-ink/8 border-t border-ink/8 text-sm">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <dt className="text-muted-foreground">{fact.label}</dt>
                      <dd className="text-right font-medium text-ink">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section id="visit" className="scroll-mt-6 bg-white py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-6">
            <h2 className="text-balance font-display text-[clamp(1.875rem,4.5vw,3rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-ink">
              Visit
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-[17px] leading-relaxed text-muted-foreground">
              On Linden Street, a short walk from the river path. Walk in. No
              reservations.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/10">
              <div className="md:pr-8">
                <div className="flex items-center gap-2">
                  <MapPin className="size-4 text-pine" aria-hidden="true" />
                  <h3 className="text-sm font-medium text-ink">Address</h3>
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-ink/80">
                  124 Linden Street
                  <br />
                  Riverside, California 92501
                </p>
              </div>

              <div className="md:px-8">
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-pine" aria-hidden="true" />
                  <h3 className="text-sm font-medium text-ink">Hours</h3>
                </div>
                <dl className="mt-3 flex flex-col gap-1.5 text-[17px] leading-relaxed text-ink/80">
                  {hours.map((entry) => (
                    <div
                      key={entry.day}
                      className="flex justify-between gap-4"
                    >
                      <dt>{entry.day}</dt>
                      <dd className="tabular-nums">{entry.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="md:pl-8">
                <div className="flex items-center gap-2">
                  <Mail className="size-4 text-pine" aria-hidden="true" />
                  <h3 className="text-sm font-medium text-ink">Contact</h3>
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-ink/80">
                  hello@heron.coffee
                  <br />
                  (951) 555-0142
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-pine text-mist">
          <div className="mx-auto w-full max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-20">
            <div className="max-w-2xl">
              <h2 className="text-balance font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-mist">
                Come say hi
              </h2>
              <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-mist/80">
                Bring a book or a friend. The wifi is fine but the coffee is
                better.
              </p>
              <a href="#menu" className="btn btn-light mt-8">
                See the menu
              </a>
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
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist/70">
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
              <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-6 text-xs text-mist/65">
                <p>Heron Coffee, Riverside</p>
                <p>Made by crxsh</p>
              </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
