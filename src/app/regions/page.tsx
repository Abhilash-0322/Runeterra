import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import RegionCard from "@/components/RegionCard";
import AnimatedSection from "@/components/AnimatedSection";
import { regions } from "@/data/regions";
import { championSplash } from "@/lib/images";

export const metadata = {
  title: "Regions — Runeterra",
  description: "Explore the nations and territories of the League of Legends universe.",
};

export default function RegionsPage() {
  return (
    <>
      <PageHeader
        title="Regions of Runeterra"
        subtitle="Twelve nations, countless stories. From the progressive spires of Piltover to the cursed mists of the Shadow Isles."
        gradient="from-emerald-950/30 via-lol-blue to-lol-dark"
      />
      <section className="py-16 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
            {regions.map((region, i) => (
              <RegionCard key={region.slug} region={region} index={i} />
            ))}
          </div>

          <div className="space-y-16">
            {regions.map((region, i) => (
              <AnimatedSection key={region.slug} delay={i * 0.05} direction={i % 2 === 0 ? "left" : "right"}>
                <div id={region.slug} className="scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-lol-blue/20">
                  <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="md:col-span-1 h-56 md:h-auto relative min-h-[200px]">
                      <Image
                        src={championSplash(region.imageKey)}
                        alt={region.name}
                        fill
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-lol-blue/80 hidden md:block" />
                      <div className="absolute inset-0 bg-gradient-to-t from-lol-blue to-transparent md:hidden" />
                    </div>
                    <div className="md:col-span-2 p-8">
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="w-3 h-12 rounded-full"
                          style={{ backgroundColor: region.color }}
                        />
                        <div>
                          <h2 className="font-display text-3xl font-bold text-white">{region.name}</h2>
                          <p className="text-sm" style={{ color: region.color }}>{region.tagline}</p>
                        </div>
                      </div>
                      <p className="text-gray-300 leading-relaxed mb-4">{region.lore}</p>
                      <div className="flex flex-wrap gap-2">
                        {region.champions.map((c) => (
                          <span
                            key={c}
                            className="text-xs px-3 py-1 rounded-full border"
                            style={{
                              borderColor: `${region.color}30`,
                              color: region.color,
                              backgroundColor: `${region.color}10`,
                            }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
