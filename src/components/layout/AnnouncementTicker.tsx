const TICKER_ITEMS = [
  "PharmaCo Public Demo",
  "Illustrative independent pharmacy storefront",
  "Jaunpur, Uttar Pradesh",
  "Care, close to home — frontend demo only (no real orders or prescriptions)",
];

function TickerGroup() {
  return (
    <div className="flex items-center shrink-0">
      {TICKER_ITEMS.map((item, idx) => (
        <span key={idx} className="inline-flex items-center">
          <span className="px-4 whitespace-nowrap">{item}</span>
          <span
            className="h-1 w-1 rounded-full bg-amber-soft shrink-0"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

export function AnnouncementTicker() {
  return (
    <div
      className="ticker-container bg-forest text-ivory text-xs py-1.5 overflow-hidden border-b border-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-amber-soft"
      tabIndex={0}
      role="region"
      aria-label="PharmaCo public demo announcement"
    >
      {/* Single screen-reader announcement without duplicated repetition */}
      <p className="sr-only">
        PharmaCo Public Demo — Illustrative independent pharmacy storefront for
        Jaunpur, Uttar Pradesh. Care, close to home. Frontend demo only.
      </p>

      {/* Seamless duplicated visual track */}
      <div className="ticker-track" aria-hidden="true">
        <TickerGroup />
        <TickerGroup />
      </div>
    </div>
  );
}
