"use client";

import Link from "next/link";
import { useRef, type MouseEvent } from "react";

type NavLink = { href: string; label: string };

/**
 * Menu mobile com <details> nativo: abre e fecha mesmo sem JavaScript.
 * Com JavaScript, fecha ao tocar num link, já que a navegação do Next
 * mantém o cabeçalho montado e o <details> ficaria aberto.
 */
export function MobileMenu({ links }: { links: NavLink[] }) {
  const ref = useRef<HTMLDetailsElement>(null);

  function closeOnLinkClick(e: MouseEvent<HTMLElement>) {
    if ((e.target as HTMLElement).closest("a") && ref.current) {
      ref.current.open = false;
    }
  }

  return (
    <details ref={ref} className="group relative xl:hidden">
      <summary
        className="grid size-11 cursor-pointer list-none place-content-center rounded-full border border-white/15 [&::-webkit-details-marker]:hidden"
        aria-label="Abrir menu"
      >
        <span className="block h-0.5 w-5 bg-foam transition group-open:translate-y-[3px] group-open:rotate-45" />
        <span className="mt-1 block h-0.5 w-5 bg-foam transition group-open:-translate-y-[3px] group-open:-rotate-45" />
      </summary>
      <nav
        aria-label="Menu"
        onClick={closeOnLinkClick}
        className="absolute right-0 top-14 w-64 rounded-2xl border border-white/10 bg-ink-soft p-2 shadow-2xl"
      >
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block rounded-xl px-4 py-3 font-semibold hover:bg-white/5 hover:text-brand">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
