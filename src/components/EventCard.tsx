import Link from "next/link";
import { ArrowIcon, PinIcon } from "./icons";
import { EventStatus } from "./EventStatus";
import { dateBadge, formatEventDate, venueLabel, type SiteEvent } from "@/lib/events";

/** Card em formato de "post" para a agenda de eventos. */
export function EventCard({ event, headingLevel = "h2" }: { event: SiteEvent; headingLevel?: "h2" | "h3" }) {
  const { day, month } = dateBadge(event.start);
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-soft transition hover:border-brand">
      <div className="relative flex aspect-[4/3] items-end justify-between overflow-hidden bg-[radial-gradient(circle_at_80%_10%,rgba(244,188,33,0.55),transparent_55%),linear-gradient(160deg,#2a1622,#130911)] p-6">
        <div aria-hidden="true" className="absolute -right-8 -top-8 size-40 rounded-full border-[18px] border-brand/25" />
        <div aria-hidden="true" className="absolute right-10 top-16 size-10 rounded-full bg-foam/10" />
        <div className="relative flex flex-col items-start gap-2">
          <EventStatus end={event.end} />
          <span className="whitespace-nowrap rounded-full bg-ink/70 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand">
            {event.category}
          </span>
        </div>
        <time
          dateTime={event.start}
          className="relative grid min-w-20 place-items-center rounded-2xl bg-brand px-4 py-3 text-ink shadow-xl shadow-black/40"
        >
          <span className="font-display text-5xl leading-none">{day}</span>
          <span className="text-sm font-extrabold tracking-widest">{month}</span>
        </time>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Heading className="font-display text-2xl leading-tight">
          <Link href={`/eventos/${event.slug}`} className="after:absolute after:inset-0 group-hover:text-brand">
            {event.title}
          </Link>
        </Heading>
        <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-foam/70">
          <PinIcon className="size-4 shrink-0 text-brand" /> {venueLabel(event)}
        </p>
        <p className="mt-1 text-sm font-semibold text-foam/70 first-letter:uppercase">{formatEventDate(event)}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-foam/75">{event.summary}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">
          Ver detalhes <ArrowIcon />
        </span>
      </div>
    </article>
  );
}
