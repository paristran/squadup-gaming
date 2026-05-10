"use client";

import React from "react";
import Link from "next/link";
import { Gamepad2 } from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "LFG", href: "/lfg" },
    { label: "Tournaments", href: "/tournaments" },
    { label: "Player Stats", href: "/stats" },
    { label: "Squads", href: "/squads" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  Games: [
    { label: "Valorant", href: "#" },
    { label: "League of Legends", href: "#" },
    { label: "Mobile Legends", href: "#" },
    { label: "PUBG Mobile", href: "#" },
    { label: "Genshin Impact", href: "#" },
    { label: "Apex Legends", href: "#" },
  ],
  Community: [
    { label: "Discord", href: "#" },
    { label: "Twitter / X", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Creators Program", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press Kit", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

const regions = [
  "Japan",
  "Korea",
  "Philippines",
  "Vietnam",
  "Australia",
  "Indonesia",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border-subtle bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {/* Brand Column */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <Gamepad2 className="w-7 h-7 text-squad-500" />
                <span className="text-xl font-bold gradient-text">
                  SquadUp
                </span>
              </Link>
              <p className="text-text-secondary text-sm mb-4 max-w-xs">
                Find your squad. Climb the ranks. The ultimate gaming community
                platform for APAC.
              </p>
              <div className="flex flex-wrap gap-2">
                {regions.map((region) => (
                  <span
                    key={region}
                    className="px-2 py-1 rounded text-xs bg-surface-lighter text-text-muted border border-border-subtle"
                  >
                    {region}
                  </span>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-sm font-semibold text-text-primary mb-3">
                  {category}
                </h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-text-muted hover:text-squad-400 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} SquadUp. All rights reserved.
          </p>
          <p className="text-xs text-text-muted">
            Made with{" "}
            <span className="text-red-400">&#9829;</span> for APAC gamers
          </p>
        </div>
      </div>
    </footer>
  );
}
