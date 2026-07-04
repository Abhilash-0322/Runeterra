"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PageHeader from "@/components/PageHeader";
import AnimatedSection from "@/components/AnimatedSection";
import { azIndex, alphabet, getEntriesByLetter } from "@/data/az-index";
import { Search } from "lucide-react";

export default function AtoZPage() {
  const [activeLetter, setActiveLetter] = useState("A");
  const [search, setSearch] = useState("");

  const filtered = search
    ? azIndex.filter(
        (e) =>
          e.term.toLowerCase().includes(search.toLowerCase()) ||
          e.definition.toLowerCase().includes(search.toLowerCase())
      )
    : getEntriesByLetter(activeLetter);

  const lettersWithEntries = new Set(azIndex.map((e) => e.letter));

  return (
    <>
      <PageHeader
        title="A-Z Guide"
        subtitle="Everything about League of Legends, from A to Z. Champions, gameplay, lore, esports, and more."
        gradient="from-cyan-950/30 via-lol-blue to-lol-dark"
      />

      <section className="py-16 bg-lol-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative max-w-md mx-auto mb-12">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search terms..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-lol-blue/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-gold/40 transition-colors"
              />
            </div>
          </AnimatedSection>

          {!search && (
            <AnimatedSection delay={0.1}>
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {alphabet.map((letter) => (
                  <button
                    key={letter}
                    onClick={() => setActiveLetter(letter)}
                    disabled={!lettersWithEntries.has(letter)}
                    className={`w-10 h-10 rounded-lg text-sm font-bold transition-all duration-300 ${
                      activeLetter === letter
                        ? "bg-gold text-lol-dark"
                        : lettersWithEntries.has(letter)
                        ? "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-gold"
                        : "bg-white/5 text-gray-700 cursor-not-allowed"
                    }`}
                  >
                    {letter}
                  </button>
                ))}
              </div>
            </AnimatedSection>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((entry, i) => (
              <motion.div
                key={`${entry.letter}-${entry.term}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-5 rounded-xl border border-white/10 bg-lol-blue/20 hover:border-gold/20 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-gold/10 text-gold font-display font-bold text-lg flex items-center justify-center shrink-0">
                    {entry.letter}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-white">{entry.term}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-500">
                        {entry.category}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{entry.definition}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 mt-8">No terms found matching your search.</p>
          )}
        </div>
      </section>
    </>
  );
}
