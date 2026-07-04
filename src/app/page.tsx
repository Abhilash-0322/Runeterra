import Hero from "@/components/Hero";
import AnimatedSection from "@/components/AnimatedSection";
import ChampionCard from "@/components/ChampionCard";
import MusicCard from "@/components/MusicCard";
import RegionCard from "@/components/RegionCard";
import Link from "next/link";
import Image from "next/image";
import { champions } from "@/data/champions";
import { musicTracks } from "@/data/music";
import { regions } from "@/data/regions";
import { loreStories } from "@/data/lore";
import { LORE_IMAGES } from "@/lib/images";
import { ArrowRight, BookOpen, Music, Trophy, Map } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="py-24 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gradient-gold mb-4">
              Featured Champions
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Meet the legends who shape the fate of Runeterra
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {champions.slice(0, 8).map((champion, i) => (
              <ChampionCard key={champion.slug} champion={champion} index={i} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link href="/champions" className="btn-secondary group">
              View All Champions
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-lol-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gradient-gold mb-4">
              Regions of Runeterra
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              From the frozen Freljord to the cursed Shadow Isles
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {regions.slice(0, 4).map((region, i) => (
              <RegionCard key={region.slug} region={region} index={i} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link href="/regions" className="btn-secondary group">
              Explore All Regions
              <Map className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gradient-gold mb-4">
              The Anthems
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              The songs that defined Worlds and moved millions
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {musicTracks.slice(0, 4).map((track, i) => (
              <MusicCard key={track.slug} track={track} index={i} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link href="/music" className="btn-secondary group">
              All Anthems & Stories
              <Music className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-lol-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gradient-gold mb-4">
              Lore & Stories
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Ancient wars, fallen kings, and cosmic dragons
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loreStories.map((story, i) => {
              const image = LORE_IMAGES[story.slug];
              return (
                <AnimatedSection key={story.slug} delay={i * 0.1}>
                  <Link href={`/lore/${story.slug}`} className="group block h-full">
                    <div className="h-full overflow-hidden rounded-2xl bg-lol-blue/30 border border-white/10 hover:border-gold/30 transition-all duration-300">
                      {image && (
                        <div className="h-40 relative overflow-hidden">
                          <Image
                            src={image}
                            alt={story.title}
                            fill
                            sizes="33vw"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-lol-blue to-transparent" />
                        </div>
                      )}
                      <div className="p-6">
                        <span className="text-xs uppercase tracking-widest text-gold/60">{story.category}</span>
                        <h3 className="font-display text-xl font-bold text-white mt-2 group-hover:text-gold transition-colors">
                          {story.title}
                        </h3>
                        <p className="text-gray-400 text-sm mt-3 line-clamp-3">{story.excerpt}</p>
                        <div className="mt-4 flex items-center gap-2 text-gold text-sm">
                          <BookOpen className="w-4 h-4" />
                          Read Story
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-lol-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(200,155,60,0.08)_0%,_transparent_70%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <Trophy className="w-12 h-12 text-gold mx-auto mb-6" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gradient-gold mb-4">
              Worlds Championship
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8">
              13 years of glory. From Fnatic in 2011 to T1 in 2023 — relive every legendary moment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/worlds" className="btn-primary">
                Worlds History
              </Link>
              <Link href="/events" className="btn-secondary">
                Event Gallery
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
