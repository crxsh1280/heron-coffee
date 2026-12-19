"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { HeronMark } from "@/components/heron/heron-mark";

const navItems = [
  { name: "Menu", href: "#menu" },
  { name: "About", href: "#about" },
  { name: "Visit", href: "#visit" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        !menuButtonRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
        <a
          href="#top"
          className="flex min-h-11 items-center gap-2 rounded-lg text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <HeronMark className="size-7" />
          <span className="font-display text-[1.65rem] leading-none font-semibold tracking-[-0.03em]">
            Heron
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center lg:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium text-ink/70 transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#visit" className="btn btn-primary hidden sm:inline-flex">
            Visit us
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-xl border border-ink/15 bg-white text-ink transition-colors duration-150 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          ref={panelRef}
          id="mobile-menu"
          aria-label="Mobile"
          className="mx-4 rounded-[18px] border border-ink/10 bg-white p-2 shadow-[0_18px_40px_-24px_rgba(12,31,24,0.35)] lg:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center rounded-[10px] px-4 text-base font-medium text-ink transition-colors duration-150 hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-pine"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#visit"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-2 w-full"
          >
            Visit us
          </a>
        </nav>
      ) : null}
    </header>
  );
}
