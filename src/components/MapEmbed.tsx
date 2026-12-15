"use client";

import { useState } from "react";
import { PinIcon } from "./icons";

/**
 * Mapa do Google carregado só quando o visitante pede.
 * Evita cookies de terceiros e o peso do iframe no carregamento da página (Lighthouse/Core Web Vitals).
 */
export function MapEmbed({ src, title, address }: { src: string; title: string; address: string }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-ink-soft md:aspect-auto md:h-full md:min-h-80">
      {show ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 grid place-content-center gap-4 bg-[radial-gradient(circle_at_50%_40%,rgba(244,188,33,0.18),transparent_60%),repeating-linear-gradient(0deg,transparent_0_39px,rgba(255,255,255,0.04)_39px_40px),repeating-linear-gradient(90deg,transparent_0_39px,rgba(255,255,255,0.04)_39px_40px)] p-6 text-center">
          <span className="mx-auto grid size-16 place-content-center rounded-full bg-brand text-ink shadow-[0_0_0_10px_rgba(244,188,33,0.15)]">
            <PinIcon className="size-8" />
          </span>
          <p className="font-semibold">{address}</p>
          <button
            type="button"
            onClick={() => setShow(true)}
            className="mx-auto rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold transition hover:border-brand hover:text-brand"
          >
            Carregar mapa
          </button>
          <p className="text-xs text-foam/55">O mapa é do Google e só carrega quando você clica.</p>
        </div>
      )}
    </div>
  );
}
