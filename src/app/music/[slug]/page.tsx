import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import MusicTimeline from "@/components/MusicTimeline";
import { getMusicTrack, musicTracks } from "@/data/music";
import { MUSIC_IMAGES } from "@/lib/images";
import {
  ArrowLeft,
  Calendar,
  Mic,
  Clock,
  Disc3,
  BarChart3,
  Award,
  Lightbulb,
  Globe,
} from "lucide-react";

export function generateStaticParams() {
  return musicTracks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const track = getMusicTrack(slug);
  if (!track) return { title: "Track Not Found" };
  return { title: `${track.title} — Runeterra`, description: track.story };
}

export default async function MusicDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const track = getMusicTrack(slug);
  if (!track) notFound();

  const image = MUSIC_IMAGES[track.slug];
  const { details } = track;

  return (
    <>
      <section className="relative pt-32 pb-12 overflow-hidden min-h-[40vh]">
        {image && (
          <Image
            src={image}
            alt={track.title}
            fill
            priority
            className="object-cover object-top opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-lol-dark via-lol-dark/80 to-lol-dark/50" />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(135deg, ${track.color}20 0%, transparent 60%)` }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/music" className="inline-flex items-center gap-2 text-gray-300 hover:text-gold text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Music
          </Link>
          <div>
            <h1 className="font-display text-4xl sm:text-6xl font-bold text-white drop-shadow-lg">{track.title}</h1>
            <p className="text-gray-300 text-lg flex items-center gap-2 mt-2">
              <Mic className="w-4 h-4" />
              {track.artist}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mt-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {track.year}
            </span>
            {track.event && <span className="text-gold/70">{track.event}</span>}
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {details.duration}
            </span>
            <span className="flex items-center gap-1">
              <Disc3 className="w-3.5 h-3.5" />
              {details.genre}
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-lol-darker">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Quick stats */}
          <AnimatedSection>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Released", value: details.releaseDate.split(",")[0] },
                { label: "Duration", value: details.duration },
                { label: "Genre", value: details.genre.split("/")[0].trim() },
                { label: "Label", value: details.label },
              ].map((stat) => (
                <div key={stat.label} className="p-4 rounded-xl bg-lol-blue/20 border border-white/10 text-center">
                  <div className="text-gold font-semibold text-sm">{stat.value}</div>
                  <div className="text-gray-500 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <h2 className="font-display text-2xl font-bold text-gold mb-4">The Story</h2>
            <p className="text-gray-300 leading-relaxed text-lg">{track.story}</p>
          </AnimatedSection>

          {/* Song details */}
          <AnimatedSection delay={0.05}>
            <h2 className="font-display text-2xl font-bold text-gold mb-6">Song Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-white/10 bg-lol-blue/20 space-y-4">
                {details.producers && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-2">Producers</h4>
                    <p className="text-gray-300 text-sm">{details.producers.join(", ")}</p>
                  </div>
                )}
                {details.writers && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-2">Writers</h4>
                    <p className="text-gray-300 text-sm">{details.writers.join(", ")}</p>
                  </div>
                )}
                {details.featuredIn && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-2">Featured In</h4>
                    <ul className="space-y-1">
                      {details.featuredIn.map((f) => (
                        <li key={f} className="text-gray-300 text-sm flex items-start gap-2">
                          <span className="text-gold mt-0.5">◆</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="p-6 rounded-2xl border border-white/10 bg-lol-blue/20 space-y-4">
                {details.chartPerformance && (
                  <div className="flex items-start gap-3">
                    <BarChart3 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-1">Chart Performance</h4>
                      <p className="text-gray-300 text-sm">{details.chartPerformance}</p>
                    </div>
                  </div>
                )}
                {details.musicVideoViews && (
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-1">Music Video</h4>
                      <p className="text-gray-300 text-sm">{details.musicVideoViews}</p>
                    </div>
                  </div>
                )}
                {details.streams && (
                  <div className="flex items-start gap-3">
                    <Disc3 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-1">Streams</h4>
                      <p className="text-gray-300 text-sm">{details.streams}</p>
                    </div>
                  </div>
                )}
                {details.awards && (
                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-gray-500 mb-1">Notable Achievements</h4>
                      <ul className="space-y-1">
                        {details.awards.map((a) => (
                          <li key={a} className="text-gray-300 text-sm">{a}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </AnimatedSection>

          {/* Timeline */}
          <AnimatedSection delay={0.1}>
            <h2 className="font-display text-2xl font-bold text-gold mb-2">Timeline</h2>
            <p className="text-gray-500 text-sm mb-8">
              From studio sessions to legacy — the full journey of {track.title}
            </p>
            <MusicTimeline events={track.timeline} accentColor={track.color} />
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="p-6 rounded-2xl border border-white/10 bg-lol-blue/20">
              <h3 className="text-gold font-semibold text-sm uppercase tracking-wider mb-3">Key Lyrics</h3>
              <p className="text-gray-400 italic leading-relaxed text-lg">{track.lyrics}</p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <h2 className="font-display text-2xl font-bold text-gold mb-4">What It Means</h2>
            <p className="text-gray-300 leading-relaxed text-lg">{track.meaning}</p>
          </AnimatedSection>

          {/* Cultural impact */}
          <AnimatedSection delay={0.25}>
            <div
              className="p-6 rounded-2xl border bg-lol-blue/20"
              style={{ borderColor: `${track.color}30` }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-5 h-5 text-gold" />
                <h3 className="text-gold font-semibold text-sm uppercase tracking-wider">Cultural Impact</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">{details.culturalImpact}</p>
            </div>
          </AnimatedSection>

          {/* Trivia */}
          <AnimatedSection delay={0.3}>
            <div className="p-6 rounded-2xl border border-white/10 bg-lol-blue/20">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-gold" />
                <h3 className="text-gold font-semibold text-sm uppercase tracking-wider">Did You Know?</h3>
              </div>
              <ul className="space-y-3">
                {details.trivia.map((fact) => (
                  <li key={fact} className="text-gray-400 text-sm flex items-start gap-3">
                    <span className="text-gold shrink-0 mt-0.5">✦</span>
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
