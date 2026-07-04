import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import { loreStories } from "@/data/lore";
import { LORE_IMAGES } from "@/lib/images";
import { BookOpen } from "lucide-react";

export const metadata = {
  title: "Lore & Stories — Runeterra",
  description: "Dive into the rich narrative universe of League of Legends.",
};

export default function LorePage() {
  return (
    <>
      <PageHeader
        title="Lore & Stories"
        subtitle="The Rune Wars, the Ruination, cosmic dragons, and the Void — the stories that define Runeterra."
        gradient="from-indigo-950/40 via-lol-blue to-lol-dark"
      />
      <section className="py-16 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {loreStories.map((story, i) => {
              const image = LORE_IMAGES[story.slug];
              return (
                <AnimatedSection key={story.slug} delay={i * 0.1}>
                  <Link href={`/lore/${story.slug}`} className="group block h-full">
                    <article className="h-full overflow-hidden rounded-2xl border border-white/10 bg-lol-blue/20 hover:border-gold/30 transition-all duration-300">
                      {image && (
                        <div className="h-48 relative overflow-hidden">
                          <Image
                            src={image}
                            alt={story.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-lol-blue via-transparent to-transparent" />
                        </div>
                      )}
                      <div className="p-8">
                        <span className="inline-block text-xs uppercase tracking-widest text-gold/60 px-3 py-1 rounded-full bg-gold/5 border border-gold/10">
                          {story.category}
                        </span>
                        <h2 className="font-display text-2xl font-bold text-white mt-4 group-hover:text-gold transition-colors">
                          {story.title}
                        </h2>
                        <p className="text-gray-400 mt-3 leading-relaxed">{story.excerpt}</p>
                        <div className="mt-6 flex items-center justify-between">
                          <div className="flex flex-wrap gap-1.5">
                            {story.relatedChampions.slice(0, 3).map((c) => (
                              <span key={c} className="text-xs text-gray-500">{c}</span>
                            ))}
                          </div>
                          <span className="flex items-center gap-1 text-gold text-sm">
                            <BookOpen className="w-4 h-4" />
                            Read
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
