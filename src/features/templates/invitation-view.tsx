import { formatTime, formatWeddingDate } from "@/lib/utils/format";
import type { Wedding, WeddingEvent } from "@/types/database";
import { Countdown } from "./countdown";
import { cn } from "@/lib/utils";

type InviteWedding = Partial<Wedding> & {
  partner_one_name?: string | null;
  partner_two_name?: string | null;
  design_settings?: Wedding["design_settings"];
};

export function InvitationView({
  wedding,
  events = [],
  showRsvpSlot,
}: {
  wedding: InviteWedding;
  events?: WeddingEvent[];
  showRsvpSlot?: React.ReactNode;
}) {
  const settings = wedding.design_settings ?? {};
  const bg = settings.backgroundColor ?? "#FAF8F3";
  const primary = settings.primaryColor ?? "#C6A66B";
  const accent = settings.accentColor ?? "#87947B";
  const isDark = (settings.backgroundColor ?? "").toLowerCase() === "#292725";
  const coverStyle = settings.coverStyle ?? "ornate";

  return (
    <article
      className={cn("min-h-[70vh]", isDark ? "text-[#FAF8F3]" : "text-[#292725]")}
      style={{ backgroundColor: bg }}
    >
      <section
        className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 py-16 text-center"
        style={{
          backgroundImage:
            coverStyle === "floral"
              ? `radial-gradient(circle at 20% 20%, ${accent}22, transparent 40%), radial-gradient(circle at 80% 80%, ${primary}22, transparent 45%)`
              : coverStyle === "luxury"
                ? `linear-gradient(160deg, #292725, #3a3632 50%, ${primary}33)`
                : `radial-gradient(ellipse at top, ${primary}26, transparent 55%)`,
        }}
      >
        <p
          className="font-heading text-sm tracking-[0.35em] uppercase"
          style={{ color: primary }}
        >
          Together with their families
        </p>
        <h1 className="mt-6 font-heading text-4xl font-medium sm:text-5xl md:text-6xl">
          {wedding.partner_one_name || "Partner"}
          <span className="mx-3 font-normal opacity-60">&</span>
          {wedding.partner_two_name || "Partner"}
        </h1>
        <div
          className="my-8 h-px w-24"
          style={{ backgroundColor: primary }}
        />
        {wedding.wedding_date && (
          <p className="font-heading text-xl sm:text-2xl">
            {formatWeddingDate(wedding.wedding_date)}
          </p>
        )}
        {(wedding.partner_one_parents || wedding.partner_two_parents) && (
          <p className="mt-6 max-w-md text-sm opacity-75">
            {[wedding.partner_one_parents, wedding.partner_two_parents]
              .filter(Boolean)
              .join(" · ")}
          </p>
        )}
      </section>

      {wedding.wedding_date && (
        <section className="px-6 py-12 text-center">
          <p
            className="text-sm tracking-[0.2em] uppercase"
            style={{ color: accent }}
          >
            Counting down
          </p>
          <div className="mt-4">
            <Countdown date={wedding.wedding_date} accent={primary} />
          </div>
        </section>
      )}

      {wedding.invitation_message && (
        <section className="mx-auto max-w-xl px-6 py-10 text-center">
          <p className="font-heading text-2xl leading-relaxed">
            {wedding.invitation_message}
          </p>
        </section>
      )}

      <section className="mx-auto max-w-lg px-6 py-10 text-center">
        <p
          className="text-sm tracking-[0.2em] uppercase"
          style={{ color: accent }}
        >
          Celebration
        </p>
        {wedding.ceremony_time && (
          <p className="mt-3">Ceremony · {formatTime(wedding.ceremony_time)}</p>
        )}
        {wedding.reception_time && (
          <p className="mt-1">Reception · {formatTime(wedding.reception_time)}</p>
        )}
        {wedding.venue_name && (
          <p className="mt-4 font-heading text-2xl">{wedding.venue_name}</p>
        )}
        {wedding.venue_address && (
          <p className="mt-2 text-sm opacity-75">{wedding.venue_address}</p>
        )}
        {wedding.maps_url && (
          <a
            href={wedding.maps_url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-sm underline underline-offset-4"
            style={{ color: primary }}
          >
            Open in Maps
          </a>
        )}
      </section>

      {events.length > 0 && (
        <section className="border-t px-6 py-12" style={{ borderColor: `${primary}33` }}>
          <p
            className="text-center text-sm tracking-[0.2em] uppercase"
            style={{ color: accent }}
          >
            Events
          </p>
          <ul className="mx-auto mt-6 max-w-md space-y-6">
            {events.map((event) => (
              <li key={event.id} className="text-center">
                <p className="font-heading text-xl">{event.title}</p>
                <p className="mt-1 text-sm opacity-75">
                  {[
                    event.event_date && formatWeddingDate(event.event_date),
                    event.event_time && formatTime(event.event_time),
                    event.venue_name,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {showRsvpSlot && (
        <section className="border-t px-6 py-14" style={{ borderColor: `${primary}33` }}>
          {showRsvpSlot}
        </section>
      )}

      <footer className="px-6 py-10 text-center text-xs opacity-50">
        Created with Aradhana
      </footer>
    </article>
  );
}
