export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-300 to-brand-400">
      <div className="kz-dots absolute inset-0" />
      <div className="container-kz relative py-12 text-center md:py-16">
        {eyebrow && (
          <span className="inline-flex rounded-full bg-ink-900 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-400">
            {eyebrow}
          </span>
        )}
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-ink-900 sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-base text-ink-800/85 md:text-lg">{subtitle}</p>
        )}
      </div>
    </section>
  );
}

export function SectionTitle({
  title,
  hindi,
  subtitle,
}: {
  title: string;
  hindi?: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {hindi && <p className="text-sm font-semibold text-brand-600">{hindi}</p>}
      <h2 className="mt-1 text-2xl font-extrabold text-ink-900 sm:text-3xl md:text-4xl">
        {title}
      </h2>
      <div className="mx-auto mt-3 flex items-center justify-center gap-2" aria-hidden>
        <span className="h-0.5 w-10 rounded-full bg-brand-400" />
        <span className="text-brand-500">✦</span>
        <span className="h-0.5 w-10 rounded-full bg-brand-400" />
      </div>
      {subtitle && <p className="mt-4 text-ink-600">{subtitle}</p>}
    </div>
  );
}
