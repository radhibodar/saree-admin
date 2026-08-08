"use client";

import React, { useState } from 'react';
import { Search, Bell, Shield, Megaphone, User, Sparkles } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminHeader() {
  const { settings, orders, inquiries } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');

  const pendingCount = orders.filter(o => o.orderStatus === 'Pending').length + inquiries.filter(i => i.status === 'Unread').length;

  return (
    <header className="bg-[#ffffff] border-b border-stone-200 px-8 py-4 sticky top-0 z-30 flex items-center justify-between shadow-sm">
      {/* Search Bar */}
      <div className="relative max-w-md w-full">
        <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products, order #, SKU, or customers..."
          className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#4a1b1b] focus:ring-1 focus:ring-[#4a1b1b] transition-all"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-6">
        {/* Notice Bar Badge */}
        <div className="hidden lg:flex items-center gap-2 bg-[#fdfaf6] border border-[#e2c076]/40 px-3 py-1.5 rounded text-[11px] text-[#4a1b1b] font-medium">
          <Megaphone className="w-3.5 h-3.5 text-[#b33d3d] shrink-0 animate-bounce" />
          <span className="truncate max-w-xs">{settings.noticeText}</span>
        </div>

        {/* Notifications Icon */}
        <div className="relative cursor-pointer">
          <div className="p-2 text-stone-600 hover:text-[#4a1b1b] hover:bg-stone-100 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
          </div>
          {pendingCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#b33d3d] text-white text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-white">
              {pendingCount}
            </span>
          )}
        </div>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-stone-200">
          <div className="w-9 h-9 rounded-full bg-[#2b0f0f] border-2 border-[#e2c076] flex items-center justify-center text-white font-serif font-bold text-sm shadow">
            <User className="w-5 h-5 text-[#e2c076]" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-stone-900 font-sans">Store Owner</span>
              <Sparkles className="w-3 h-3 text-[#e2c076]" />
            </div>
            <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Super Admin
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
