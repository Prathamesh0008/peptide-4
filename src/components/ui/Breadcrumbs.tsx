import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1 text-xs text-muted">
        <li><Link href="/" className="hover:text-cobalt hover:underline">Catalogue</Link></li>
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="flex items-center gap-1">
            <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            {item.href ? <Link href={item.href} className="hover:text-cobalt hover:underline">{item.label}</Link> : <span className="font-semibold text-charcoal" aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
