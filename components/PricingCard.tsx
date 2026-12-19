type PricingCardProps = {
  title: string;
  price: string;
  subtitle: string;
  items: string[];
  highlighted?: boolean;
  buttonText?: string;
  buttonHref?: string;
};

export function PricingCard({
  title,
  price,
  subtitle,
  items,
  highlighted = false,
  buttonText = "Get started",
  buttonHref = "#contact",
}: PricingCardProps) {
  return (
    <div
      className={`flex flex-col rounded-xl border p-7 transition ${
        highlighted
          ? "border-sky-500/60 bg-zinc-900"
          : "border-zinc-800 bg-zinc-950"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {highlighted && (
          <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-medium text-sky-400">
            Popular
          </span>
        )}
      </div>

      <p className="mt-2 text-sm text-zinc-400">{subtitle}</p>

      <div className="mt-6 text-4xl font-bold tracking-tight text-white">
        {price}
      </div>

      <ul className="mt-7 flex-1 space-y-2.5 text-sm text-zinc-300">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="text-sky-400">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <a
        href={buttonHref}
        className={`mt-8 block rounded-md px-4 py-2.5 text-center text-sm font-semibold transition-colors ${
          highlighted
            ? "bg-sky-500 text-zinc-950 hover:bg-sky-400"
            : "border border-zinc-800 text-white hover:bg-zinc-900"
        }`}
      >
        {buttonText}
      </a>
    </div>
  );
}
