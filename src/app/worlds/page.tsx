import PageHeader from "@/components/PageHeader";
import WorldsTimeline from "@/components/WorldsTimeline";
import AnimatedSection from "@/components/AnimatedSection";
import { worldsHistory } from "@/data/worlds";
import { Trophy } from "lucide-react";

export const metadata = {
  title: "Worlds Championship — Runeterra",
  description: "Complete history of the League of Legends World Championship from 2011 to 2023.",
};

export default function WorldsPage() {
  const winners = [...new Set(worldsHistory.map((w) => w.winner))];

  return (
    <>
      <PageHeader
        title="Worlds Championship"
        subtitle="The pinnacle of competitive League of Legends. Thirteen years of glory, heartbreak, and legendary plays."
        gradient="from-amber-950/40 via-lol-blue to-lol-dark"
      />

      <section className="py-16 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-20">
              {[
                { label: "Editions", value: worldsHistory.length },
                { label: "Unique Winners", value: winners.length },
                { label: "Most Titles", value: "T1 (4)" },
                { label: "Latest", value: "2023" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-6 rounded-2xl bg-lol-blue/30 border border-white/10">
                  <Trophy className="w-6 h-6 text-gold mx-auto mb-2 opacity-60" />
                  <div className="text-2xl font-bold text-gold">{stat.value}</div>
                  <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-gradient-gold text-center mb-16">
              Championship Timeline
            </h2>
          </AnimatedSection>

          <WorldsTimeline />
        </div>
      </section>
    </>
  );
}
