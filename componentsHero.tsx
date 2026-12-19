export function Hero() {
  return (
    <section className="bg-zinc-950 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <span className="inline-block rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-sky-400">
          Available for work
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
          Fast, clean websites that actually{" "}
          <span className="text-sky-400">convert</span>.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          I build custom landing pages and business sites that load quickly,
          look right on mobile, and don&apos;t get in the way of your users.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#contact"
            className="w-full rounded-md bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 sm:w-auto"
          >
            Start a project
          </a>
          <a
            href="#work"
            className="w-full rounded-md border border-zinc-800 px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900 sm:w-auto"
          >
            See recent work
          </a>
        </div>
      </div>
    </section>
  );
}
