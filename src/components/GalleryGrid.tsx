"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Event } from "@/data/types";
import { EVENT_IMAGES } from "@/lib/images";

interface GalleryGridProps {
  events: Event[];
}

export default function GalleryGrid({ events }: GalleryGridProps) {
  const [selected, setSelected] = useState<number | null>(null);

  const navigate = (dir: number) => {
    if (selected === null) return;
    setSelected((selected + dir + events.length) % events.length);
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, i) => {
          const image = EVENT_IMAGES[event.slug];
          return (
            <motion.div
              key={event.slug}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelected(i)}
              className="cursor-pointer group"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/10 hover:border-gold/30 transition-all duration-300">
                <div className="h-56 relative">
                  {image ? (
                    <Image
                      src={image}
                      alt={event.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${event.imageGradient}`} />
                  )}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <span className="text-xs uppercase tracking-widest text-white/80 mb-2">
                      {event.type} • {event.year}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white drop-shadow-lg">{event.name}</h3>
                    {event.winner && (
                      <span className="mt-2 text-gold text-sm font-medium drop-shadow">🏆 {event.winner}</span>
                    )}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                    <p className="text-gray-200 text-sm">{event.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-lol-blue rounded-2xl border border-gold/20 overflow-hidden"
            >
              <div className="h-56 relative">
                {EVENT_IMAGES[events[selected].slug] ? (
                  <Image
                    src={EVENT_IMAGES[events[selected].slug]}
                    alt={events[selected].name}
                    fill
                    className="object-cover object-top"
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${events[selected].imageGradient}`} />
                )}
                <div className="absolute inset-0 bg-black/50" />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-10"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <h2 className="font-display text-3xl font-bold text-white drop-shadow-lg">{events[selected].name}</h2>
                  {events[selected].winner && (
                    <p className="text-gold mt-2 drop-shadow">Champion: {events[selected].winner}</p>
                  )}
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-300 leading-relaxed mb-4">{events[selected].description}</p>
                <h4 className="text-gold font-semibold mb-2 text-sm uppercase tracking-wider">Highlights</h4>
                <ul className="space-y-2">
                  {events[selected].highlights.map((h) => (
                    <li key={h} className="text-gray-400 text-sm flex items-start gap-2">
                      <span className="text-gold mt-1">◆</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-between px-6 pb-6">
                <button
                  onClick={() => navigate(-1)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate(1)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
