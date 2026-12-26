"use client";

import { useRef, useState, type ReactNode } from "react";

/*
 * Repli réservé au téléphone (moins de 640 px). Le contenu reste dans la page pour Google,
 * et rien ne change sur tablette et ordinateur.
 */

const toggle =
  "flex min-h-11 w-full cursor-pointer items-center justify-center rounded-sm border border-[#e4d7b0]/30 px-5 py-3 text-sm font-semibold text-[#e6dcc4] transition-colors hover:border-[#e4d7b0]/60 hover:text-white sm:hidden";

export function FoldCard({ name, className, children }: { name: string; className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const card = useRef<HTMLElement>(null);
  return (
    <article ref={card} data-open={open} className={`group/fold scroll-mt-20 ${className}`}>
      {children}
      <button
        type="button"
        aria-expanded={open}
        className={`mt-5 ${toggle}`}
        onClick={() => {
          setOpen(!open);
          if (open) requestAnimationFrame(() => card.current?.scrollIntoView({ block: "start", behavior: "instant" }));
        }}
      >
        {open ? "Réduire" : "Voir ce projet"}
        <span className="sr-only"> : {name}</span>
      </button>
    </article>
  );
}

export function FoldMore({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={`${className} ${open ? "" : "max-sm:hidden"}`}>{children}</div>
      {!open && (
        <button type="button" aria-expanded={false} className={toggle} onClick={() => setOpen(true)}>
          {label}
        </button>
      )}
    </>
  );
}
