"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  Target,
  TrendingUp,
  Trophy,
  Crosshair,
  Skull,
  Clock,
  Gamepad2,
  Award,
  ChevronRight,
  Flame,
  Star,
  Shield,
  Zap,
  Swords,
  Eye,
  Timer,
} from "lucide-react";

const gameTabs = [
  { id: "valorant", name: "Valorant", emoji: "🎯" },
  { id: "lol", name: "LoL", emoji: "⚔️" },
  { id: "mlbb", name: "MLBB", emoji: "📱" },
  { id: "apex", name: "Apex", emoji: "🦅" },
];

const statsOverview = {
  valorant: {
    kd: 1.34,
    winRate: 58.2,
    headshot: 24.7,
    matches: 1247,
    rank: "Diamond 2",
    nextRank: "Diamond 3",
    rr: 68,
    rrToNext: 32,
    totalPlaytime: "842h",
    topAgent: "Jett",
    topWeapon: "Vandal",
    avgScore: 268,
    clutchRate: 12.3,
  },
  lol: {
    kd: 3.2,
    winRate: 54.8,
    headshot: 0,
    matches: 892,
    rank: "Platinum 1",
    nextRank: "Diamond 4",
    rr: 64,
    rrToNext: 36,
    totalPlaytime: "612h",
    topAgent: "Zed",
    topWeapon: "N/A",
    avgScore: 5.8,
    clutchRate: 0,
  },
  mlbb: {
    kd: 4.1,
    winRate: 62.1,
    headshot: 0,
    matches: 2103,
    rank: "Mythic",
    nextRank: "Mythic Glory",
    rr: 78,
    rrToNext: 22,
    totalPlaytime: "1042h",
    topAgent: "Ling",
    topWeapon: "N/A",
    avgScore: 8.2,
    clutchRate: 0,
  },
  apex: {
    kd: 2.8,
    winRate: 12.4,
    headshot: 18.9,
    matches: 534,
    rank: "Master",
    nextRank: "Apex Predator",
    rr: 71,
    rrToNext: 29,
    totalPlaytime: "387h",
    topAgent: "Wraith",
    topWeapon: "R-301",
    avgScore: 1450,
    clutchRate: 8.7,
  },
};

const matchHistory = [
  { map: "Ascent", result: "WIN", score: "13-7", kda: "24/8/6", agent: "Jett", dmg: 3120, date: "2h ago" },
  { map: "Haven", result: "LOSS", score: "11-13", kda: "18/16/4", agent: "Omen", dmg: 2340, date: "3h ago" },
  { map: "Bind", result: "WIN", score: "13-11", kda: "22/14/3", agent: "Jett", dmg: 2890, date: "5h ago" },
  { map: "Lotus", result: "WIN", score: "13-5", kda: "19/5/8", agent: "Jett", dmg: 2680, date: "6h ago" },
  { map: "Split", result: "LOSS", score: "9-13", kda: "14/12/2", agent: "Reyna", dmg: 1980, date: "1d ago" },
  { map: "Icebox", result: "WIN", score: "13-10", kda: "21/11/5", agent: "Jett", dmg: 3020, date: "1d ago" },
];

const achievements = [
  { name: "Ace Machine", desc: "Get 50 aces", icon: Zap, progress: 100, color: "text-yellow-400" },
  { name: "Headhunter", desc: "70% headshot rate in a match", icon: Crosshair, progress: 100, color: "text-red-400" },
  { name: "Clutch King", desc: "Win 25 clutch situations", icon: Shield, progress: 72, color: "text-squad-400" },
  { name: "Marathon Gamer", desc: "Play 1000 matches", icon: Timer, progress: 85, color: "text-blue-400" },
  { name: "Ranked Warrior", desc: "Reach Diamond rank", icon: Swords, progress: 100, color: "text-purple-400" },
  { name: "Sharpshooter", desc: "1000 headshot kills", icon: Eye, progress: 64, color: "text-green-400" },
  { name: "Immortal Chase", desc: "Reach Immortal rank", icon: Star, progress: 45, color: "text-orange-400" },
  { name: "Streak Master", desc: "Win 10 games in a row", icon: Flame, progress: 80, color: "text-red-400" },
];

export default function StatsPage() {
  const [activeGame, setActiveGame] = useState("valorant");
  const stats = statsOverview[activeGame as keyof typeof statsOverview];

  const statCards = [
    {
      label: "K/D Ratio",
      value: stats.kd.toFixed(2),
      icon: Skull,
      color: "text-squad-400",
      sub: `Based on ${stats.matches} matches`,
    },
    {
      label: "Win Rate",
      value: `${stats.winRate}%`,
      icon: Trophy,
      color: "text-yellow-400",
      sub: `${Math.round(stats.matches * (stats.winRate / 100))} wins`,
    },
    {
      label: activeGame === "valorant" || activeGame === "apex" ? "Headshot %" : "Avg KDA",
      value: activeGame === "valorant" || activeGame === "apex" ? `${stats.headshot}%` : stats.kd.toFixed(1),
      icon: Crosshair,
      color: "text-red-400",
      sub: activeGame === "valorant" ? `Top weapon: ${stats.topWeapon}` : "",
    },
    {
      label: "Matches",
      value: stats.matches.toLocaleString(),
      icon: Gamepad2,
      color: "text-blue-400",
      sub: `${stats.totalPlaytime} played`,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-squad-500" />
              <h1 className="text-lg font-bold text-text-primary">
                Player Stats
              </h1>
            </div>
            <Button variant="ghost" size="sm">
              Share Profile
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Game Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {gameTabs.map((game) => (
            <button
              key={game.id}
              onClick={() => setActiveGame(game.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeGame === game.id
                  ? "bg-squad-500/10 text-squad-400 border border-squad-500/20"
                  : "text-text-muted hover:text-text-primary hover:bg-surface-lighter border border-transparent"
              }`}
            >
              <span>{game.emoji}</span>
              {game.name}
            </button>
          ))}
        </div>

        {/* Stats Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card variant="glow" className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  <span className="text-xs text-text-muted font-medium">
                    {stat.label}
                  </span>
                </div>
                <p className="text-2xl font-black text-text-primary">
                  {stat.value}
                </p>
                {stat.sub && (
                  <p className="text-xs text-text-muted mt-1">{stat.sub}</p>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Rank Progress + Performance Graph */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Rank Progress */}
          <Card variant="glow" className="p-6">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
              Rank Progress
            </h3>
            <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-squad-500/20 to-blue-500/20 border border-squad-500/30 flex items-center justify-center">
                <span className="text-3xl">💎</span>
              </div>
              <div>
                <h4 className="text-xl font-black text-text-primary">
                  {stats.rank}
                </h4>
                <p className="text-sm text-text-muted">
                  {stats.rr} RR — {stats.rrToNext} RR to {stats.nextRank}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="w-full h-3 rounded-full bg-surface-lighter overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.rr}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-squad-500 to-blue-500"
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-text-muted">{stats.rank}</span>
                <span className="text-xs text-text-muted">{stats.nextRank}</span>
              </div>
            </div>

            {/* Extra Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-surface-lighter border border-border-subtle">
                <p className="text-xs text-text-muted">Top Agent</p>
                <p className="text-sm font-bold text-text-primary">{stats.topAgent}</p>
              </div>
              <div className="p-3 rounded-lg bg-surface-lighter border border-border-subtle">
                <p className="text-xs text-text-muted">Avg Score</p>
                <p className="text-sm font-bold text-text-primary">{stats.avgScore}</p>
              </div>
            </div>
          </Card>

          {/* Performance Graph Placeholder */}
          <Card variant="glow" className="p-6">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
              Performance Trend
            </h3>
            <div className="h-48 flex items-end gap-1 px-2">
              {[40, 55, 45, 65, 50, 70, 60, 75, 68, 80, 72, 85, 78, 82, 90, 88, 92, 85, 95, 88].map(
                (val, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{ duration: 0.5, delay: i * 0.02 }}
                    className="flex-1 rounded-t bg-gradient-to-t from-squad-500/40 to-squad-500/10 hover:from-squad-500/60 hover:to-squad-500/30 transition-colors cursor-pointer min-w-0"
                    title={`Match ${i + 1}: ${val}% performance`}
                  />
                )
              )}
            </div>
            <div className="flex justify-between mt-2 text-xs text-text-muted px-2">
              <span>Last 20 matches</span>
              <span className="text-success">+12% avg improvement</span>
            </div>
          </Card>
        </div>

        {/* Match History + Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Match History */}
          <Card variant="glow" className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
                Match History
              </h3>
              <button className="text-xs text-squad-400 hover:text-squad-300 flex items-center gap-1">
                View All <ChevronRight className="w-3 h-3" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border-subtle">
                    <th className="text-left py-2 text-text-muted font-medium text-xs">Map</th>
                    <th className="text-left py-2 text-text-muted font-medium text-xs">Result</th>
                    <th className="text-left py-2 text-text-muted font-medium text-xs">Score</th>
                    <th className="text-left py-2 text-text-muted font-medium text-xs">KDA</th>
                    <th className="text-left py-2 text-text-muted font-medium text-xs hidden sm:table-cell">Agent</th>
                    <th className="text-left py-2 text-text-muted font-medium text-xs hidden md:table-cell">Damage</th>
                    <th className="text-left py-2 text-text-muted font-medium text-xs">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {matchHistory.map((match, i) => (
                    <tr
                      key={i}
                      className="border-b border-border-subtle/50 hover:bg-surface-lighter/50 transition-colors"
                    >
                      <td className="py-3 font-medium text-text-primary">{match.map}</td>
                      <td className="py-3">
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded ${
                            match.result === "WIN"
                              ? "bg-success/10 text-success"
                              : "bg-accent-red/10 text-accent-red"
                          }`}
                        >
                          {match.result}
                        </span>
                      </td>
                      <td className="py-3 text-text-secondary">{match.score}</td>
                      <td className="py-3 text-text-secondary font-mono">{match.kda}</td>
                      <td className="py-3 text-text-muted hidden sm:table-cell">{match.agent}</td>
                      <td className="py-3 text-text-muted hidden md:table-cell">{match.dmg}</td>
                      <td className="py-3 text-text-muted text-xs">{match.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Achievements */}
          <Card variant="glow" className="p-6">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
              Achievements
            </h3>
            <div className="space-y-3">
              {achievements.map((ach) => (
                <div
                  key={ach.name}
                  className="p-3 rounded-lg bg-surface-lighter border border-border-subtle hover:border-squad-500/20 transition-all"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <ach.icon className={`w-4 h-4 ${ach.color}`} />
                    <span className="text-sm font-semibold text-text-primary">
                      {ach.name}
                    </span>
                    {ach.progress === 100 && (
                      <Award className="w-3 h-3 text-yellow-400 ml-auto" />
                    )}
                  </div>
                  <p className="text-xs text-text-muted mb-2">{ach.desc}</p>
                  <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        ach.progress === 100
                          ? "bg-gradient-to-r from-yellow-400 to-yellow-500"
                          : "bg-gradient-to-r from-squad-500 to-blue-500"
                      }`}
                      style={{ width: `${ach.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-text-muted mt-1 text-right">
                    {ach.progress}%
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
