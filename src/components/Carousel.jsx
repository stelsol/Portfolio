import { Children, useEffect, useRef, useState } from "react";

// Carrossel: qualquer coisa colocada dentro dele vira um slide.
export default function Carousel({ children, prevLabel, nextLabel }) {
  const ref = useRef(null);
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);

  const step = () => {
    const kids = ref.current?.children;
    if (!kids || kids.length < 2) return kids?.[0]?.offsetWidth ?? 1;
    return kids[1].offsetLeft - kids[0].offsetLeft;
  };

  const goTo = (i) => {
    const el = ref.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(items.length - 1, i));
    el.scrollTo({ left: clamped * step(), behavior: "smooth" });
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => setActive(Math.round(el.scrollLeft / step()));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [items.length]);

  const arrow =
    "flex size-11 cursor-pointer items-center justify-center rounded-full border border-violet bg-ink/75 text-lg transition hover:bg-glow/30 hover:shadow-[0_0_18px_rgba(168,85,247,.45)] disabled:cursor-default disabled:opacity-30 disabled:hover:bg-ink/75 disabled:hover:shadow-none";

  return (
    <div role="region" aria-roledescription="carousel">
      <div
        ref={ref}
        className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, i) => (
          <div
            key={child.key ?? i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${items.length}`}
            className="w-[min(380px,82vw)] shrink-0 snap-start"
          >
            {child}
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-5">
        <button
          className={arrow}
          onClick={() => goTo(active - 1)}
          disabled={active <= 0}
          aria-label={prevLabel}
        >
          ←
        </button>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`${i + 1} / ${items.length}`}
              aria-current={i === active}
              className={`h-2.5 cursor-pointer rounded-full transition-all ${i === active ? "w-7 bg-glow" : "w-2.5 bg-violet/40 hover:bg-violet"}`}
            />
          ))}
        </div>
        <button
          className={arrow}
          onClick={() => goTo(active + 1)}
          disabled={active >= items.length - 1}
          aria-label={nextLabel}
        >
          →
        </button>
      </div>
    </div>
  );
}
