export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-10 text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row">
        <div>
          <span className="text-base font-semibold text-white">
            Aypo<span className="text-sky-400">.</span>
          </span>
          <p className="mt-1 text-xs text-zinc-500">
            © {new Date().getFullYear()} Aypo. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <a href="#features" className="transition-colors hover:text-white">
            Features
          </a>
          <a href="#work" className="transition-colors hover:text-white">
            Work
          </a>
          <a
            href="https://discord.gg/Nq8rnBzWU4"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-white"
          >
            Discord
          </a>
        </div>
      </div>
    </footer>
  );
}
