import Link from "next/link";
import { Swords } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-lol-darker border-t border-gold/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <Swords className="w-4 h-4 text-lol-dark" />
              </div>
              <span className="font-display text-lg font-bold text-gold">Runeterra</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Your ultimate guide to the world of League of Legends. Explore champions,
              lore, music, esports history, and everything in between.
            </p>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2">
              {["Champions", "Map", "Regions", "Lore", "Music", "Events"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase() === "map" ? "maps" : item.toLowerCase()}`}
                    className="text-gray-400 hover:text-gold text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">Learn</h4>
            <ul className="space-y-2">
              {[
                { label: "Worlds", href: "/worlds" },
                { label: "A-Z Guide", href: "/a-to-z" },
                { label: "Events", href: "/events" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-gold text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gold/10 text-center">
          <p className="text-gray-500 text-xs">
            Fan-made project. League of Legends and all related properties are trademarks of Riot Games, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
