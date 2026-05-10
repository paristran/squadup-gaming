import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toString();
}

export function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export function getRankColor(rank: string): string {
  const rankColors: Record<string, string> = {
    Iron: "#6b7280",
    Bronze: "#cd7f32",
    Silver: "#c0c0c0",
    Gold: "#ffd700",
    Platinum: "#06b6d4",
    Diamond: "#b9f2ff",
    Ascendant: "#22c55e",
    Immortal: "#ef4444",
    Radiant: "#fbbf24",
    Challenger: "#f97316",
    Grandmaster: "#ef4444",
    Master: "#a855f7",
    Mythic: "#ec4899",
    Legend: "#f59e0b",
    Conqueror: "#ef4444",
  };
  return rankColors[rank] || "#06b6d4";
}

export function getGameIcon(game: string): string {
  const icons: Record<string, string> = {
    Valorant: "🎯",
    "League of Legends": "⚔️",
    "Mobile Legends": "📱",
    "PUBG Mobile": "🔫",
    "Genshin Impact": "✨",
    "Apex Legends": "🦅",
    "CS2": "💣",
    "Dota 2": "🛡️",
    "Overwatch 2": "🎮",
    "Fortnite": "🏗️",
    "Free Fire": "🔥",
    "Call of Duty Mobile": "🎯",
  };
  return icons[game] || "🎮";
}
