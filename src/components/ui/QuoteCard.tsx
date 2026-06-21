"use client";

import React from "react";
import { Quote } from "lucide-react";

interface QuoteCardProps {
  content: string;
  author: string;
}

export default function QuoteCard({ content, author }: QuoteCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-700/30 bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-purple-500/10 p-6">
      <div className="absolute top-4 left-4 text-indigo-500/20">
        <Quote className="w-12 h-12" />
      </div>
      <div className="relative pt-8">
        <p className="text-base text-slate-200 italic leading-relaxed">
          &ldquo;{content}&rdquo;
        </p>
        <p className="mt-4 text-sm font-medium text-indigo-400">
          &mdash; {author}
        </p>
      </div>
    </div>
  );
}
