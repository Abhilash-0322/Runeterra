"use client";

import { motion } from "framer-motion";
import { MusicTimelineEvent } from "@/data/types";
import {
  PenLine,
  Rocket,
  Mic2,
  Trophy,
  Sparkles,
} from "lucide-react";

const typeConfig = {
  creation: { icon: PenLine, color: "#74B9FF", label: "Creation" },
  release: { icon: Rocket, color: "#00CEC9", label: "Release" },
  performance: { icon: Mic2, color: "#E84393", label: "Performance" },
  milestone: { icon: Trophy, color: "#F39C12", label: "Milestone" },
  legacy: { icon: Sparkles, color: "#A29BFE", label: "Legacy" },
};

interface MusicTimelineProps {
  events: MusicTimelineEvent[];
  accentColor: string;
}

export default function MusicTimeline({ events, accentColor }: MusicTimelineProps) {
  return (
    <div className="relative">
      <div
        className="absolute left-[19px] top-2 bottom-2 w-px"
        style={{
          background: `linear-gradient(to bottom, ${accentColor}80, ${accentColor}20, transparent)`,
        }}
      />

      <div className="space-y-0">
        {events.map((event, i) => {
          const config = typeConfig[event.type];
          const Icon = config.icon;

          return (
            <motion.div
              key={`${event.date}-${event.title}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="relative flex gap-5 pb-10 last:pb-0"
            >
              <div className="relative z-10 shrink-0">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center border-2 bg-lol-dark"
                  style={{ borderColor: config.color }}
                >
                  <Icon className="w-4 h-4" style={{ color: config.color }} />
                </div>
              </div>

              <div className="flex-1 pt-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-gold/80">{event.date}</span>
                  <span
                    className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{
                      color: config.color,
                      backgroundColor: `${config.color}15`,
                      border: `1px solid ${config.color}30`,
                    }}
                  >
                    {config.label}
                  </span>
                </div>
                <h4 className="font-semibold text-white text-lg mb-2">{event.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{event.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
