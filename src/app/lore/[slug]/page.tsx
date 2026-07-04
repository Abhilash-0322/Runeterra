import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { getLoreStory, loreStories } from "@/data/lore";
import { LORE_IMAGES } from "@/lib/images";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return loreStories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getLoreStory(slug);
  if (!story) return { title: "Story Not Found" };
  return { title: `${story.title} — Runeterra`, description: story.excerpt };
}

export default async function LoreDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getLoreStory(slug);
  if (!story) notFound();

  const image = LORE_IMAGES[story.slug];

  return (
    <>
      <section className="relative pt-32 pb-12 overflow-hidden min-h-[40vh]">
        {image && (
          <Image
            src={image}
            alt={story.title}
            fill
            priority
            className="object-cover object-top opacity-35"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-lol-dark via-lol-dark/80 to-lol-dark/50" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/lore" className="inline-flex items-center gap-2 text-gray-300 hover:text-gold text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Lore
          </Link>
          <span className="text-xs uppercase tracking-widest text-gold/60">{story.category}</span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mt-2 drop-shadow-lg">
            {story.title}
          </h1>
          <p className="text-gray-300 mt-4 text-lg">{story.excerpt}</p>
        </div>
      </section>

      <section className="py-12 bg-lol-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="prose prose-invert max-w-none">
              {story.content.split("\n\n").map((paragraph, i) => (
                <p key={i} className="text-gray-300 leading-relaxed text-lg mb-6">
                  {paragraph}
                </p>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="mt-12 p-6 rounded-2xl border border-white/10 bg-lol-blue/20">
              <h3 className="text-gold font-semibold text-sm uppercase tracking-wider mb-3">
                Related Champions
              </h3>
              <div className="flex flex-wrap gap-2">
                {story.relatedChampions.map((c) => (
                  <span key={c} className="px-3 py-1 rounded-full bg-white/5 text-gray-300 text-sm">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
