"use client";

import { motion } from "framer-motion";
import { worldsHistory } from "@/data/worlds";
import { Trophy } from "lucide-react";

export default function WorldsTimeline() {
  return (
    <div className="relative">
      <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/50 via-gold/20 to-transparent sm:-translate-x-px" />

      <div className="space-y-12">
        {worldsHistory.map((edition, i) => (
          <motion.div
            key={edition.year}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className={`relative flex items-center gap-8 ${
              i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
            } flex-row`}
          >
            <div className="hidden sm:block sm:w-1/2" />
            <div className="absolute left-4 sm:left-1/2 w-3 h-3 rounded-full bg-gold border-2 border-lol-dark -translate-x-1.5 sm:-translate-x-1.5 z-10" />
            <div className="ml-12 sm:ml-0 sm:w-1/2">
              <div className="p-6 rounded-2xl bg-lol-blue/50 border border-white/10 hover:border-gold/20 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-display text-2xl font-bold text-gold">{edition.year}</span>
                  <Trophy className="w-4 h-4 text-gold/60" />
                </div>
                <h3 className="text-white font-semibold text-lg">{edition.winner}</h3>
                <p className="text-gray-500 text-sm">vs {edition.runnerUp}</p>
                <p className="text-gray-400 text-sm mt-3">{edition.memorableMoment}</p>
                {edition.anthem !== "N/A" && (
                  <p className="text-gold/70 text-xs mt-2">🎵 {edition.anthem}</p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
