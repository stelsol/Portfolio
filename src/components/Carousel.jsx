import { Children, useEffect, useRef, useState } from "react";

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

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") goTo(active - 1);
    if (e.key === "ArrowRight") goTo(active + 1);
  };

  const arrow =
    "flex size-12 cursor-pointer items-center justify-center rounded-full border border-violet bg-ink/75 text-xl transition hover:bg-glow/30 hover:shadow-[0_0_18px_rgba(168,85,247,.45)] disabled:cursor-default disabled:opacity-30 disabled:hover:bg-ink/75 disabled:hover:shadow-none";

  return (
    <div role="region" aria-roledescription="carousel" onKeyDown={onKeyDown}>
      <div className="relative">
        <div
          ref={ref}
          style={{ paddingInline: "calc(50% - min(400px, 78vw) / 2)" }}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [scrollbar-width:none] md:gap-8 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((child, i) => (
            <div
              key={child.key ?? i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${items.length}`}
              // Clicar num card do lado traz ele para o centro, em vez de abrir o projeto
              onClickCapture={(e) => {
                if (i !== active) {
                  e.preventDefault();
                  goTo(i);
                }
              }}
              className={`w-[min(400px,78vw)] shrink-0 snap-center transition duration-500 ${
                i === active ? "scale-100 opacity-100" : "scale-90 opacity-50"
              }`}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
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
