import PageHeader from "@/components/PageHeader";
import GalleryGrid from "@/components/GalleryGrid";
import AnimatedSection from "@/components/AnimatedSection";
import { events } from "@/data/events";

export const metadata = {
  title: "Events Gallery — Runeterra",
  description: "Relive Worlds, MSI, and iconic League of Legends events through our interactive gallery.",
};

export default function EventsPage() {
  return (
    <>
      <PageHeader
        title="Events Gallery"
        subtitle="Worlds finals, MSI showdowns, K/DA debuts, and anniversary celebrations — click any event to explore."
        gradient="from-violet-950/40 via-lol-blue to-lol-dark"
      />
      <section className="py-16 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-wrap gap-3 mb-12 justify-center">
              {["All", "Worlds", "MSI", "All-Star", "Anniversary"].map((filter) => (
                <span
                  key={filter}
                  className="px-4 py-2 rounded-full text-sm border border-white/10 text-gray-400 hover:border-gold/30 hover:text-gold transition-colors cursor-default"
                >
                  {filter}
                </span>
              ))}
            </div>
          </AnimatedSection>
          <GalleryGrid events={events} />
        </div>
      </section>
    </>
  );
}
