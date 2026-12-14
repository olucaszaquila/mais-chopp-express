/**
 * Recriação tipográfica do logo "+Chopp EXPRESS" (círculo amarelo, letra preta).
 * TODO: substituir pelo arquivo vetorial oficial (SVG) quando a empresa enviar.
 */
export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = {
    sm: "size-12 text-[0.95rem]",
    md: "size-14 text-[1.1rem]",
    lg: "size-40 text-[2.9rem]",
  }[size];
  const sub = { sm: "text-[0.32rem]", md: "text-[0.38rem]", lg: "text-[0.95rem]" }[size];

  return (
    <span
      aria-hidden="true"
      className={`${dims} grid shrink-0 place-content-center rounded-full bg-brand text-ink shadow-[0_0_0_3px_var(--color-ink),0_0_0_5px_var(--color-brand)]`}
    >
      <span className="-rotate-6 font-display leading-none tracking-tight">
        <span className="align-[0.1em] text-[1.15em]">+</span>Chopp
      </span>
      <span className={`${sub} -mt-[0.1em] text-center font-sans font-extrabold tracking-[0.25em]`}>EXPRESS</span>
    </span>
  );
}
