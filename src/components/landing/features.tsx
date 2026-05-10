"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  Users,
  Trophy,
  BarChart3,
  Mic,
  GraduationCap,
  Tv,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Squad Finder",
    description:
      "Find the perfect teammates filtered by game, rank, region, and play style. Never solo queue again.",
    color: "text-squad-400",
    glow: "group-hover:shadow-squad-500/20",
  },
  {
    icon: Trophy,
    title: "Tournament Hub",
    description:
      "Join or create tournaments with real prizes. From casual scrims to pro-level competitions across APAC.",
    color: "text-yellow-400",
    glow: "group-hover:shadow-yellow-500/20",
  },
  {
    icon: BarChart3,
    title: "Player Stats",
    description:
      "Track your K/D, win rate, headshot percentage, and rank progress across all your games in one place.",
    color: "text-blue-400",
    glow: "group-hover:shadow-blue-500/20",
  },
  {
    icon: Mic,
    title: "Voice Chat Rooms",
    description:
      "Drop-in voice channels for your squad. Crystal-clear comms with minimal latency for APAC servers.",
    color: "text-green-400",
    glow: "group-hover:shadow-green-500/20",
  },
  {
    icon: GraduationCap,
    title: "Coaching",
    description:
      "Learn from Radiant, Challenger, and Immortal players. 1-on-1 and group coaching sessions available.",
    color: "text-purple-400",
    glow: "group-hover:shadow-purple-500/20",
  },
  {
    icon: Tv,
    title: "Stream Integration",
    description:
      "Connect Twitch and YouTube. Build your audience, run community tournaments, and grow your brand.",
    color: "text-red-400",
    glow: "group-hover:shadow-red-500/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Features() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.05)_0%,transparent_60%)]" />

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
            FEATURES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-text-primary mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Dominate</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            From finding teammates to tracking your climb — SquadUp has every
            tool a gamer needs.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Card
                variant="glow"
                className={`group p-6 h-full cursor-default ${feature.glow}`}
              >
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-surface-lighter border border-border-subtle group-hover:border-squad-500/30 transition-colors">
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-squad-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
