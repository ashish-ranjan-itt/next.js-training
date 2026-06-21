"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  gradient: string;
  iconColor: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  gradient,
  iconColor,
}: StatCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-700/30 p-6 ${gradient} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full bg-white/5 group-hover:scale-110 transition-transform duration-500" />
      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-300/80">{title}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
        </div>
        <div
          className={`p-3 rounded-xl bg-white/10 backdrop-blur-sm ${iconColor}`}
        >
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
