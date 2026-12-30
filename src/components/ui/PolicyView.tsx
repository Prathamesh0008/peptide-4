import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function PolicyView({ crumb, title, subtitle, sections }: { crumb: string; title: string; subtitle: string; sections: { heading: string; body: string }[] }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: crumb }]} />
      <h1 className="text-3xl font-bold text-charcoal">{title}</h1>
      <p className="mt-1 text-sm text-muted">{subtitle}</p>
      <div className="mt-6 space-y-4">
        {sections.map((s) => (
          <section key={s.heading} className="rounded border border-line bg-white p-5">
            <h2 className="text-lg font-semibold text-charcoal">{s.heading}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
