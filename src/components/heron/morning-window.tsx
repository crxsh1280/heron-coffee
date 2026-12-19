export function MorningWindow({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-t-[13rem] rounded-b-[1.25rem] border border-ink/10 bg-[#e9efe4]">
        <svg
          viewBox="0 0 560 680"
          role="img"
          aria-label="Illustration of a heron standing in the river at sunrise, with reeds and still water"
          className="block h-auto w-full"
        >
          <rect width="560" height="680" fill="#e9efe4" />
          <circle cx="158" cy="178" r="64" fill="#e85d2a" />

          <path
            d="M0 402 C110 372 200 392 286 380 C380 366 470 384 560 362 L560 470 L0 470 Z"
            fill="#c6d5c6"
          />
          <rect y="446" width="560" height="234" fill="#d9e4d9" />

          <ellipse cx="158" cy="506" rx="46" ry="9" fill="#e85d2a" opacity="0.3" />
          <ellipse cx="158" cy="534" rx="30" ry="6" fill="#e85d2a" opacity="0.22" />
          <ellipse cx="158" cy="558" rx="18" ry="4" fill="#e85d2a" opacity="0.16" />

          <g
            stroke="#123b2c"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="0.18"
          >
            <path d="M52 492h46" />
            <path d="M232 482h34" />
            <path d="M438 498h58" />
            <path d="M78 634h54" />
            <path d="M300 620h66" />
            <path d="M404 646h46" />
            <path d="M186 592h38" />
            <path d="M486 574h36" />
          </g>

          <g stroke="#0c2a20" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M388 548v58" />
            <path d="M388 606l-12 5" />
            <path d="M410 550v58" />
            <path d="M410 608l12 5" />
          </g>

          <path
            d="M334 498 C356 466 418 460 448 484 C472 504 466 540 436 554 C406 566 362 560 342 542 C328 530 324 512 334 498 Z"
            fill="#0c2a20"
          />
          <path
            d="M366 506 C392 488 432 490 452 506 C436 530 396 542 366 534 Z"
            fill="#f2f5ef"
            opacity="0.12"
          />

          <path
            d="M352 504 C330 462 358 432 334 400"
            stroke="#0c2a20"
            strokeWidth="15"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse
            cx="330"
            cy="392"
            rx="16"
            ry="12"
            fill="#0c2a20"
            transform="rotate(-12 330 392)"
          />
          <path d="M320 384 L244 398 L320 398 Z" fill="#0c2a20" />
          <path
            d="M342 384 L360 378"
            stroke="#0c2a20"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          <g stroke="#123b2c" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M48 680 C50 624 44 584 58 544" />
            <path d="M78 680 C80 634 90 602 82 566" />
            <path d="M106 680 C106 644 116 612 110 590" />
            <path d="M512 680 C512 630 504 596 516 558" />
            <path d="M540 680 C540 640 548 612 542 590" />
          </g>
          <g fill="#123b2c">
            <ellipse cx="58" cy="552" rx="7" ry="17" transform="rotate(8 58 552)" />
            <ellipse cx="82" cy="574" rx="6" ry="15" transform="rotate(6 82 574)" />
            <ellipse
              cx="516"
              cy="566"
              rx="7"
              ry="17"
              transform="rotate(-8 516 566)"
            />
          </g>
        </svg>
      </div>
      <figcaption className="mt-4 flex items-start gap-3 text-sm leading-snug text-muted-foreground">
        <span
          className="mt-2 h-px w-7 shrink-0 bg-clementine"
          aria-hidden="true"
        />
        <span>The heron visits the river behind the shop most mornings.</span>
      </figcaption>
    </figure>
  );
}
