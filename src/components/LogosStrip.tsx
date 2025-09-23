const logos = ['Atlas Solar', 'Northwind FinTech', 'Brightline Health', 'Cobalt Staffing', 'Evergreen Advisors'];

export function LogosStrip() {
  return (
    <section className="py-10" aria-label="Clients served">
      <div className="container max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-6 opacity-80">
          {logos.map((logo) => (
            <div key={logo} className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
