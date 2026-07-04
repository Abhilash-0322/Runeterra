import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { getChampion, champions } from "@/data/champions";
import { championSplash } from "@/lib/images";
import { ArrowLeft, Quote } from "lucide-react";

export function generateStaticParams() {
  return champions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const champion = getChampion(slug);
  if (!champion) return { title: "Champion Not Found" };
  return {
    title: `${champion.name} — Runeterra`,
    description: champion.lore,
  };
}

export default async function ChampionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const champion = getChampion(slug);
  if (!champion) notFound();

  const splash = championSplash(champion.slug);

  return (
    <>
      <section className="relative pt-32 pb-16 overflow-hidden min-h-[50vh]">
        <Image
          src={splash}
          alt={champion.name}
          fill
          priority
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-lol-dark via-lol-dark/70 to-lol-dark/40" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `linear-gradient(135deg, ${champion.color}30 0%, transparent 60%)`,
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/champions" className="inline-flex items-center gap-2 text-gray-300 hover:text-gold text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Champions
          </Link>
          <div className="flex flex-col lg:flex-row gap-12 items-end">
            <div className="flex-1">
              <span className="text-sm uppercase tracking-widest" style={{ color: champion.color }}>
                {champion.region} • {champion.role}
              </span>
              <h1 className="font-display text-5xl sm:text-7xl font-bold text-white mt-2 drop-shadow-lg">
                {champion.name}
              </h1>
              <p className="text-xl text-gray-300 mt-2">{champion.title}</p>
            </div>
            <div className="flex items-center gap-2 pb-2">
              <span className="text-sm text-gray-400">Difficulty</span>
              <div className="flex gap-1">
                {Array.from({ length: 10 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full ${i < champion.difficulty ? "bg-gold" : "bg-gray-700"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <AnimatedSection>
                <h2 className="font-display text-2xl font-bold text-gold mb-4">Lore</h2>
                <p className="text-gray-300 leading-relaxed text-lg">{champion.lore}</p>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <div className="p-6 rounded-2xl border border-white/10 bg-lol-blue/30">
                  <Quote className="w-6 h-6 text-gold/40 mb-3" />
                  <p className="text-gray-300 italic text-lg">&ldquo;{champion.quote}&rdquo;</p>
                  <p className="text-gray-500 text-sm mt-2">— {champion.name}</p>
                </div>
              </AnimatedSection>
            </div>

            <AnimatedSection delay={0.2}>
              <div className="p-6 rounded-2xl border border-white/10 bg-lol-blue/30 sticky top-24">
                <h3 className="font-display text-xl font-bold text-gold mb-4">Abilities</h3>
                <ul className="space-y-3">
                  {champion.abilities.map((ability, i) => (
                    <li key={ability} className="flex items-center gap-3">
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                        style={{
                          backgroundColor: `${champion.color}20`,
                          color: champion.color,
                        }}
                      >
                        {i === champion.abilities.length - 1 ? "R" : ["Q", "W", "E"][i] || "P"}
                      </span>
                      <span className="text-gray-300">{ability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
