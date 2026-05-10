"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Trophy, Zap, ChevronDown } from "lucide-react";

const floatingGames = [
  { name: "Valorant", color: "#ef4444", x: "10%", y: "20%", delay: 0 },
  { name: "LoL", color: "#06b6d4", x: "80%", y: "15%", delay: 0.5 },
  { name: "MLBB", color: "#3b82f6", x: "15%", y: "70%", delay: 1 },
  { name: "PUBG", color: "#f59e0b", x: "75%", y: "65%", delay: 1.5 },
  { name: "Genshin", color: "#a855f7", x: "50%", y: "10%", delay: 0.8 },
  { name: "Apex", color: "#ef4444", x: "88%", y: "45%", delay: 1.2 },
];

const stats = [
  { value: "1M+", label: "Gamers", icon: Users },
  { value: "50K+", label: "Squads", icon: Zap },
  { value: "10K+", label: "Tournaments", icon: Trophy },
];

function NeonParticle({ delay, x }: { delay: number; x: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-squad-400"
      style={{ left: `${x}%`, bottom: "0%" }}
      initial={{ opacity: 0, y: 0 }}
      animate={{
        opacity: [0, 1, 0.5, 0],
        y: [-20, -200, -400],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  );
}

export default function Hero() {
  const [particles] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 4,
    }))
  );

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background">
        {/* Grid */}
        <div className="absolute inset-0 bg-grid opacity-50" />
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)]" />
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />

        {/* Neon Particles */}
        {particles.map((p) => (
          <NeonParticle key={p.id} delay={p.delay} x={p.x} />
        ))}

        {/* Floating Game Cards */}
        {floatingGames.map((game, i) => (
          <motion.div
            key={game.name}
            className="absolute hidden sm:block"
            style={{ left: game.x, top: game.y }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [0.95, 1, 0.95],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              delay: game.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div
              className="px-3 py-1.5 rounded-lg text-xs font-bold glass"
              style={{
                borderColor: `${game.color}40`,
                color: game.color,
              }}
            >
              {game.name}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-sm"
        >
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-text-secondary">
            12,847 gamers online right now
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight mb-6"
        >
          <span className="gradient-text neon-text">Find Your Squad.</span>
          <br />
          <span className="gradient-text-red neon-text-red">
            Climb The Ranks.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10"
        >
          The ultimate gaming community for APAC — LFG, tournaments, stats, and
          squads. Connect with gamers across{" "}
          <span className="text-squad-400">Japan</span>,{" "}
          <span className="text-squad-400">Korea</span>,{" "}
          <span className="text-squad-400">Philippines</span>,{" "}
          <span className="text-squad-400">Vietnam</span>,{" "}
          <span className="text-squad-400">Australia</span> &{" "}
          <span className="text-squad-400">Indonesia</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button variant="neon" size="xl">
            Join SquadUp
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button variant="outline" size="xl">
            Browse Squads
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-8 sm:gap-16"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <stat.icon className="w-4 h-4 text-squad-500" />
                <span className="text-2xl sm:text-3xl font-black text-text-primary">
                  {stat.value}
                </span>
              </div>
              <span className="text-sm text-text-muted">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6 text-squad-500/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
