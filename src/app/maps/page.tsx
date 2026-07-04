import PageHeader from "@/components/PageHeader";
import RuneterraMap from "@/components/RuneterraMap";
import AnimatedSection from "@/components/AnimatedSection";
import { mapRegions } from "@/data/maps";

export const metadata = {
  title: "Map of Runeterra — Runeterra",
  description: "Interactive map of Runeterra. Explore all regions, nations, and territories of the League of Legends universe.",
};

export default function MapsPage() {
  return (
    <>
      <PageHeader
        title="Map of Runeterra"
        subtitle="Click any region marker to discover champions, lore, and the stories that shaped the world."
        gradient="from-teal-950/40 via-lol-blue to-lol-dark"
      />
      <section className="py-16 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RuneterraMap />
        </div>
      </section>

      <section className="py-16 bg-lol-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-gradient-gold mb-4">
              All Regions
            </h2>
            <p className="text-gray-400">Twelve nations and realms across the world of Runeterra</p>
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {mapRegions.map((region, i) => (
              <AnimatedSection key={region.slug} delay={i * 0.05}>
                <div className="p-4 rounded-xl border border-white/10 bg-lol-blue/20 hover:border-gold/20 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: region.color }}
                    />
                    <h3 className="font-semibold text-white text-sm">{region.name}</h3>
                  </div>
                  <p className="text-gray-500 text-xs line-clamp-2">{region.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
