import PageHeader from "@/components/PageHeader";
import ChampionCard from "@/components/ChampionCard";
import { champions } from "@/data/champions";

export const metadata = {
  title: "Champions — Runeterra",
  description: "Explore all League of Legends champions with lore, abilities, and stats.",
};

export default function ChampionsPage() {
  return (
    <>
      <PageHeader
        title="Champions"
        subtitle="Over 160 legends battle across Runeterra. Discover their stories, abilities, and origins."
        gradient="from-purple-950/50 via-lol-blue to-lol-dark"
      />
      <section className="py-16 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {champions.map((champion, i) => (
              <ChampionCard key={champion.slug} champion={champion} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
