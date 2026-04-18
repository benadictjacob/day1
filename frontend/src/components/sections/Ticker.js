export default function Ticker() {
  const items = [
    "REIMAGINE WASTE",
    "REVIVE EARTH",
    "CIRCULAR ECONOMY",
    "RESOURCE RECOVERY",
    "GENERATIONAL IMPACT",
    "SUSTAINABLE FUTURE",
  ];

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div data-testid="ticker-section" className="w-full overflow-hidden bg-primary text-primary-foreground py-5 flex">
      <div className="animate-marquee whitespace-nowrap flex items-center shrink-0">
        {repeated.map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="font-display text-xs md:text-sm font-bold tracking-[0.25em] uppercase mx-8">
              {item}
            </span>
            <span className="text-primary-foreground/30 mx-2 text-lg">+</span>
          </div>
        ))}
      </div>
    </div>
  );
}
