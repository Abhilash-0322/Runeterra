"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ParticleBackground from "./ParticleBackground";
import { championSplash } from "@/lib/images";

const HERO_CHAMPIONS = ["Ahri", "Yasuo", "Jinx", "Lux"];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={championSplash("Aatrox")}
          alt="League of Legends"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-lol-dark/90 via-lol-dark/80 to-lol-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(200,155,60,0.15)_0%,_transparent_70%)]" />
      </div>
      <ParticleBackground />

      <div className="absolute inset-0 opacity-20 hidden lg:block">
        {HERO_CHAMPIONS.map((champ, i) => (
          <motion.div
            key={champ}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            animate={{ opacity: 0.4, x: 0 }}
            transition={{ delay: 1 + i * 0.2, duration: 1 }}
            className={`absolute w-48 h-64 overflow-hidden rounded-2xl border border-white/10 ${
              i === 0 ? "left-[5%] top-[20%]" :
              i === 1 ? "right-[5%] top-[15%]" :
              i === 2 ? "left-[8%] bottom-[15%]" :
              "right-[8%] bottom-[20%]"
            }`}
          >
            <Image
              src={championSplash(champ)}
              alt={champ}
              fill
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lol-dark to-transparent" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gold/80 text-sm uppercase tracking-[0.3em] mb-6 font-medium"
          >
            Welcome to Runeterra
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold mb-6"
          >
            <span className="text-gradient-gold">League of</span>
            <br />
            <span className="text-white">Legends</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-gray-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Explore champions, uncover ancient lore, relive epic Worlds moments,
            and dive into the anthems that defined a generation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/champions" className="btn-primary group">
              Explore Champions
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/maps" className="btn-secondary">
              Explore the Map
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { label: "Champions", value: "160+", href: "/champions" },
            { label: "Regions", value: "12", href: "/maps" },
            { label: "Worlds", value: "13+", href: "/worlds" },
            { label: "Anthems", value: "8+", href: "/music" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + i * 0.1 }}
            >
              <Link href={stat.href} className="block p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/30 hover:bg-white/10 transition-all duration-300">
                <div className="text-2xl sm:text-3xl font-bold text-gold">{stat.value}</div>
                <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-gold/30 flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-gold rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
