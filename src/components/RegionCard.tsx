"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { Region } from "@/data/types";
import { championSplash } from "@/lib/images";

interface RegionCardProps {
  region: Region;
  index: number;
}

export default function RegionCard({ region, index }: RegionCardProps) {
  const splash = championSplash(region.imageKey);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <Link href={`/regions#${region.slug}`} className="group block h-full">
        <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 hover:border-gold/30 transition-all duration-500">
          <div className="h-44 relative overflow-hidden">
            <Image
              src={splash}
              alt={region.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lol-blue via-transparent to-transparent" />
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{ backgroundColor: region.color }}
            />
          </div>
          <div className="p-6 bg-lol-blue/50">
            <h3 className="font-display text-xl font-bold text-white group-hover:text-gold transition-colors">
              {region.name}
            </h3>
            <p className="text-sm mt-1" style={{ color: region.color }}>{region.tagline}</p>
            <p className="text-gray-400 text-sm mt-3 line-clamp-3">{region.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {region.champions.slice(0, 4).map((c) => (
                <span
                  key={c}
                  className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400"
                >
                  {c}
                </span>
              ))}
              {region.champions.length > 4 && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-500">
                  +{region.champions.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
