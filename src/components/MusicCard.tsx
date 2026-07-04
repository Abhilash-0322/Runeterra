"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { MusicTrack } from "@/data/types";
import { MUSIC_IMAGES } from "@/lib/images";
import { Play, Calendar } from "lucide-react";

interface MusicCardProps {
  track: MusicTrack;
  index: number;
}

export default function MusicCard({ track, index }: MusicCardProps) {
  const image = MUSIC_IMAGES[track.slug];

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <Link href={`/music/${track.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 hover:border-gold/30 transition-all duration-500 bg-lol-blue/30">
          {image && (
            <div className="h-32 relative overflow-hidden">
              <Image
                src={image}
                alt={track.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-lol-blue via-lol-blue/80 to-transparent" />
            </div>
          )}
          <div
            className="absolute top-0 left-0 w-1 h-full transition-all duration-500 group-hover:w-2 z-10"
            style={{ backgroundColor: track.color }}
          />
          <div className={`relative p-6 pl-8`}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-white group-hover:text-gold transition-colors">
                  {track.title}
                </h3>
                <p className="text-gray-400 mt-1">{track.artist}</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-12 h-12 rounded-full flex items-center justify-center border-2 group-hover:border-gold transition-colors shrink-0"
                style={{ borderColor: `${track.color}60` }}
              >
                <Play className="w-5 h-5" style={{ color: track.color }} />
              </motion.div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {track.year}
              </span>
              {track.event && (
                <span className="text-gold/70">{track.event}</span>
              )}
            </div>
            <p className="text-gray-400 text-sm line-clamp-2">{track.story}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
