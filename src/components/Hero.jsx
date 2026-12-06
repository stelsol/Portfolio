export default function Hero({ text }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-72px)] flex-col items-center justify-center overflow-hidden px-5 py-10 text-center"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 " />
      <div className="relative animate-pop">
        <img
          src="./logo.png"
          alt="Stelsol"
          className="relative mx-auto w-[min(680px,88vw)] animate-float drop-shadow-[0_0_28px_rgba(168,85,247,.55)]"
        />
      </div>
      <h1 className="relative mb-3 mt-5 font-display text-lg font-semibold leading-snug md:text-2xl">
        {text.title}
      </h1>
      <p className="relative mx-auto max-w-[44ch] text-mute">{text.tagline}</p>
    </section>
  );
}
