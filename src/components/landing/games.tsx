"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const games = [
  {
    name: "Valorant",
    genre: "Tactical FPS",
    color: "#ef4444",
    players: "14M+",
    emoji: "🎯",
  },
  {
    name: "League of Legends",
    genre: "MOBA",
    color: "#06b6d4",
    players: "180M+",
    emoji: "⚔️",
  },
  {
    name: "Mobile Legends",
    genre: "Mobile MOBA",
    color: "#3b82f6",
    players: "100M+",
    emoji: "📱",
  },
  {
    name: "Genshin Impact",
    genre: "Action RPG",
    color: "#a855f7",
    players: "65M+",
    emoji: "✨",
  },
  {
    name: "PUBG Mobile",
    genre: "Battle Royale",
    color: "#f59e0b",
    players: "120M+",
    emoji: "🔫",
  },
  {
    name: "Apex Legends",
    genre: "Battle Royale",
    color: "#ef4444",
    players: "130M+",
    emoji: "🦅",
  },
];

export default function GamesSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.04)_0%,transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-squad-500/10 text-squad-400 border border-squad-500/20 mb-4">
            SUPPORTED GAMES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-text-primary mb-4">
            Play Your{" "}
            <span className="gradient-text">Favorite Games</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            SquadUp supports the biggest titles in APAC — and we&apos;re adding
            more every week.
          </p>
        </motion.div>

        {/* Game Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {games.map((game, i) => (
            <motion.div
              key={game.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Card
                variant="glow"
                className="p-4 text-center cursor-default group"
              >
                <div
                  className="w-14 h-14 rounded-xl mx-auto mb-3 flex items-center justify-center text-2xl border transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `${game.color}15`,
                    borderColor: `${game.color}30`,
                  }}
                >
                  {game.emoji}
                </div>
                <h3 className="font-bold text-text-primary text-sm mb-1 group-hover:text-squad-300 transition-colors">
                  {game.name}
                </h3>
                <p className="text-xs text-text-muted">{game.genre}</p>
                <p
                  className="text-xs font-semibold mt-2"
                  style={{ color: game.color }}
                >
                  {game.players}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* More Games */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-8"
        >
          <p className="text-text-muted">
            And{" "}
            <span className="text-squad-400 font-bold">50+ more games</span>{" "}
            including CS2, Dota 2, Overwatch 2, Fortnite, Free Fire & more
          </p>
        </motion.div>
      </div>
    </section>
  );
}
