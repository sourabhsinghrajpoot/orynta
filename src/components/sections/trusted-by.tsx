import { Reveal } from "@/components/site/reveal";
import { trustedBrands } from "@/data/site";

export function TrustedBy() {
  return (
    <section aria-label="Trusted by" className="border-y border-white/10 bg-white/[0.025] py-8">
      <div className="section-shell">
        <Reveal className="grid gap-6 lg:grid-cols-[0.36fr_1fr] lg:items-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/48">
            Trusted by ambitious teams
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {trustedBrands.map((brand) => (
              <div key={brand} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-center font-display text-sm font-semibold text-white/72">
                {brand}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
