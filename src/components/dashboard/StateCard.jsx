"use client";

import { Card } from "@heroui/react";

export function StateCard({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/80 p-0 shadow-lg shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-cyan-500/10"
          >
            {/* Glow Effect */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-500/10 blur-3xl transition group-hover:bg-cyan-500/20" />

            <Card.Content className="relative z-10 p-5">
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-700/80 bg-zinc-900 text-cyan-400 shadow-inner">
                  {Icon && <Icon className="h-5 w-5" />}
                </div>

                {item.badge && (
                  <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-300">
                    {item.badge}
                  </span>
                )}
              </div>

              <p className="text-sm font-medium text-zinc-400">
                {item.title}
              </p>

              <h3 className="mt-2 text-3xl font-bold tracking-tight text-white">
                {item.value}
              </h3>

              {item.description && (
                <p className="mt-3 text-xs text-zinc-500">
                  {item.description}
                </p>
              )}
            </Card.Content>
          </Card>
        );
      })}
    </div>
  );
}