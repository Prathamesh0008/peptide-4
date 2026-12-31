"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export function Accordion({ items, idPrefix = "bs-faq" }: { items: { q: string; a: string }[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line rounded border border-line bg-panel">
      {items.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <div key={item.q} className="px-4">
            <h3>
              <button id={`${idPrefix}-b-${idx}`} type="button" aria-expanded={isOpen} aria-controls={`${idPrefix}-p-${idx}`} onClick={() => setOpen(isOpen ? null : idx)} className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-charcoal hover:text-cobalt">
                <span>{item.q}</span>
                {isOpen ? <Minus className="h-4 w-4 text-cobalt" /> : <Plus className="h-4 w-4 text-muted" />}
              </button>
            </h3>
            <div id={`${idPrefix}-p-${idx}`} role="region" aria-labelledby={`${idPrefix}-b-${idx}`} hidden={!isOpen} className="pb-4 text-base text-muted">{item.a}</div>
          </div>
        );
      })}
    </div>
  );
}
