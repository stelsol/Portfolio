import { useEffect, useState } from "react";

export default function Gallery({ images, name, text }) {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!images.length) {
    if (!import.meta.env.DEV) return null;
    return (
      <div className="rounded-2xl border-2 border-dashed border-violet/60 p-8 text-center text-mute">
        Adicione prints em public/projects e liste em "images" no src/data.js
        (aparece só no modo dev).
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4 font-display text-base font-semibold text-lilac">
        {text.gallery}
      </h2>
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setOpen(i)}
            aria-label={`${text.zoom} ${i + 1}`}
            className="cursor-zoom-in overflow-hidden rounded-2xl border border-violet/30 bg-panel transition hover:border-violet hover:shadow-[0_8px_30px_rgba(124,58,237,.3)]"
          >
            <img
              src={src}
              alt={`${name} ${i + 1}`}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={name}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <button
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 rounded-full border border-violet bg-ink px-4 py-2 text-sm"
          >
            {text.close}
          </button>
          <img
            src={images[open]}
            alt={`${name} ${open + 1}`}
            className="max-h-[90vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
