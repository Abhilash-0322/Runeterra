"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { mapRegions } from "@/data/maps";
import { regions } from "@/data/regions";
import { RUNETERRA_MAP, championSplash } from "@/lib/images";
import { MapPin, X, ArrowRight } from "lucide-react";

export default function RuneterraMap() {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const active = mapRegions.find((r) => r.slug === selected);
  const hasRegionPage = active ? regions.some((r) => r.slug === active.slug) : false;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="relative rounded-2xl overflow-hidden border border-gold/20 shadow-2xl shadow-gold/5">
          <div className="relative aspect-[16/10] bg-lol-darker">
            <Image
              src={RUNETERRA_MAP}
              alt="Map of Runeterra"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-lol-dark/20" />

            {mapRegions.map((region) => {
              const isActive = selected === region.slug;
              const isHovered = hovered === region.slug;

              return (
                <button
                  key={region.slug}
                  onClick={() => setSelected(isActive ? null : region.slug)}
                  onMouseEnter={() => setHovered(region.slug)}
                  onMouseLeave={() => setHovered(null)}
                  className="absolute z-10 -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${region.mapX}%`, top: `${region.mapY}%` }}
                  aria-label={region.name}
                >
                  <motion.div
                    animate={{
                      scale: isActive || isHovered ? 1.3 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative"
                  >
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: region.color }}
                        animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                    <div
                      className={`w-4 h-4 rounded-full border-2 border-white shadow-lg transition-colors ${
                        isActive ? "w-5 h-5" : ""
                      }`}
                      style={{
                        backgroundColor: region.color,
                        boxShadow: isActive || isHovered ? `0 0 20px ${region.color}` : undefined,
                      }}
                    />
                  </motion.div>

                  <AnimatePresence>
                    {(isHovered || isActive) && (
                      <motion.span
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        className="absolute left-1/2 -translate-x-1/2 top-6 whitespace-nowrap px-2 py-1 rounded-md bg-lol-dark/90 border border-white/10 text-xs text-white font-medium pointer-events-none"
                      >
                        {region.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 pointer-events-none">
            {mapRegions.slice(0, 6).map((r) => (
              <span
                key={r.slug}
                className="text-xs px-2 py-1 rounded-full bg-lol-dark/80 border border-white/10 text-gray-400"
              >
                <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: r.color }} />
                {r.name}
              </span>
            ))}
            <span className="text-xs px-2 py-1 rounded-full bg-lol-dark/80 border border-white/10 text-gray-500">
              +{mapRegions.length - 6} more
            </span>
          </div>
        </div>

        <p className="text-gray-500 text-sm mt-4 text-center">
          Click any marker to explore a region of Runeterra
        </p>
      </div>

      <div className="lg:col-span-1">
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="sticky top-24 rounded-2xl border border-white/10 overflow-hidden bg-lol-blue/30"
            >
              <div className="h-48 relative">
                <Image
                  src={championSplash(active.imageKey)}
                  alt={active.name}
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lol-blue via-lol-blue/30 to-transparent" />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-3 right-3 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70 lg:hidden"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <h3 className="font-display text-2xl font-bold text-white">{active.name}</h3>
                  <p className="text-sm" style={{ color: active.color }}>{active.tagline}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-300 text-sm leading-relaxed mb-4">{active.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {active.champions.map((c) => (
                    <span
                      key={c}
                      className="text-xs px-2 py-1 rounded-full border"
                      style={{
                        borderColor: `${active.color}30`,
                        color: active.color,
                        backgroundColor: `${active.color}10`,
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
                {hasRegionPage && (
                  <Link
                    href={`/regions#${active.slug}`}
                    className="inline-flex items-center gap-2 text-gold text-sm hover:underline"
                  >
                    Full region lore
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="sticky top-24 p-8 rounded-2xl border border-dashed border-white/10 bg-lol-blue/10 text-center"
            >
              <MapPin className="w-10 h-10 text-gold/40 mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-white mb-2">Explore Runeterra</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Select a region on the map to discover its champions, lore, and story.
              </p>
              <div className="mt-6 space-y-2">
                {mapRegions.slice(0, 5).map((r) => (
                  <button
                    key={r.slug}
                    onClick={() => setSelected(r.slug)}
                    className="w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left"
                  >
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: r.color }} />
                    <span className="text-gray-300 text-sm">{r.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
