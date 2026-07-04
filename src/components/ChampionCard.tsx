"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { Champion } from "@/data/types";
import { championSplash } from "@/lib/images";

interface ChampionCardProps {
  champion: Champion;
  index: number;
}

export default function ChampionCard({ champion, index }: ChampionCardProps) {
  const splash = championSplash(champion.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
    >
      <Link href={`/champions/${champion.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-lol-blue/50 hover:border-gold/40 transition-all duration-500">
          <div className="h-56 relative overflow-hidden">
            <Image
              src={splash}
              alt={champion.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top scale-100 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lol-blue via-lol-blue/40 to-transparent" />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"
              style={{
                background: `radial-gradient(circle at center, ${champion.color}40 0%, transparent 70%)`,
              }}
            />
          </div>

          <div className="p-5">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-display text-lg font-bold text-white group-hover:text-gold transition-colors">
                  {champion.name}
                </h3>
                <p className="text-gray-400 text-sm">{champion.title}</p>
              </div>
              <span
                className="text-xs px-2 py-1 rounded-full border"
                style={{
                  borderColor: `${champion.color}40`,
                  color: champion.color,
                  backgroundColor: `${champion.color}10`,
                }}
              >
                {champion.role.split(" / ")[0]}
              </span>
            </div>
            <p className="text-gray-500 text-sm line-clamp-2">{champion.lore}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs text-gray-500">{champion.region}</span>
              <span className="text-gray-600">•</span>
              <div className="flex gap-0.5">
                {Array.from({ length: 10 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full ${
                      i < champion.difficulty ? "bg-gold" : "bg-gray-700"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
