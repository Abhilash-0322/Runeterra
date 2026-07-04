import PageHeader from "@/components/PageHeader";
import MusicCard from "@/components/MusicCard";
import AnimatedSection from "@/components/AnimatedSection";
import { musicTracks } from "@/data/music";

export const metadata = {
  title: "Music & Anthems — Runeterra",
  description: "The stories behind RISE, Warriors, Legends Never Die, and every iconic League of Legends anthem.",
};

export default function MusicPage() {
  return (
    <>
      <PageHeader
        title="Music & Anthems"
        subtitle="From Warriors to GODS — the songs that moved millions and defined the sound of esports."
        gradient="from-rose-950/40 via-lol-blue to-lol-dark"
      />

      <section className="py-8 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="p-8 rounded-2xl border border-gold/20 bg-gradient-to-r from-gold/5 to-transparent mb-16">
              <h2 className="font-display text-2xl font-bold text-gold mb-3">The Sound of League</h2>
              <p className="text-gray-300 leading-relaxed max-w-3xl">
                Riot Games didn&apos;t just create a game — they built a music label. Every Worlds anthem tells
                a story of rising, falling, and rising again. K/DA redefined virtual artists. True Damage
                brought hip-hop to Runeterra. These aren&apos;t just songs — they&apos;re the soundtrack to
                millions of dreams.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {musicTracks.map((track, i) => (
              <MusicCard key={track.slug} track={track} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
