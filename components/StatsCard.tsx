"use client";

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  trend?: string;
  trendType?: 'up' | 'down' | 'neutral';
  color?: string;
}

export default function StatsCard({ title, value, subtext, icon: Icon, trend, trendType = 'up' }: StatsCardProps) {
  return (
    <div className="bg-white border border-stone-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-[#2b0f0f] font-serif">{value}</h3>
        </div>
        <div className="w-11 h-11 rounded-lg bg-[#2b0f0f] text-[#e2c076] flex items-center justify-center border border-[#e2c076]/40 shadow-sm group-hover:scale-105 transition-transform">
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {(subtext || trend) && (
        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
          {trend && (
            <span className={`font-semibold flex items-center gap-1 ${
              trendType === 'up' ? 'text-emerald-600' : trendType === 'down' ? 'text-red-600' : 'text-stone-500'
            }`}>
              {trend}
            </span>
          )}
          {subtext && <span className="text-stone-400 text-[10px]">{subtext}</span>}
        </div>
      )}

      {/* Decorative accent strip */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4a1b1b] via-[#e2c076] to-[#4a1b1b] opacity-80" />
    </div>
  );
}
