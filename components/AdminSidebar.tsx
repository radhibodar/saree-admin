"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ShoppingCart, 
  Layers, 
  Image as ImageIcon, 
  Ticket, 
  Users, 
  Star, 
  FileText, 
  MessageSquare, 
  Settings, 
  ExternalLink,
  Store
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function AdminSidebar() {
  const pathname = usePathname();
  const { orders, inquiries } = useAdmin();

  const pendingOrdersCount = orders.filter(o => o.orderStatus === 'Pending' || o.orderStatus === 'Processing').length;
  const unreadInquiriesCount = inquiries.filter(i => i.status === 'Unread').length;

  const navItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Sarees & Catalog', href: '/products', icon: ShoppingBag },
    { name: 'Orders & Fulfillment', href: '/orders', icon: ShoppingCart, badge: pendingOrdersCount },
    { name: 'Categories & Types', href: '/categories', icon: Layers },
    { name: 'Banners & Offers', href: '/banners', icon: ImageIcon },
    { name: 'Coupons & Promo', href: '/coupons', icon: Ticket },
    { name: 'Customers', href: '/customers', icon: Users },
    { name: 'Reviews Moderation', href: '/reviews', icon: Star },
    { name: 'Saree Blogs', href: '/blogs', icon: FileText },
    { name: 'Inquiries & Support', href: '/inquiries', icon: MessageSquare, badge: unreadInquiriesCount },
    { name: 'Store Settings', href: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#2b0f0f] text-[#ebd9c8] min-h-screen flex flex-col border-r border-[#4a1b1b] shrink-0 sticky top-0 h-screen overflow-y-auto">
      {/* Brand Header */}
      <div className="p-6 border-b border-[#4a1b1b] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 border-2 border-[#e2c076] rounded-full flex items-center justify-center font-serif text-xl font-bold text-[#e2c076] bg-[#3d0e0e] shadow-inner">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold text-white tracking-wide">Maharani</span>
            <span className="text-[9px] tracking-[0.25em] text-[#e2c076] uppercase font-semibold">Admin Panel</span>
          </div>
        </Link>
      </div>

      {/* Quick View Frontend Link */}
      <div className="px-4 py-3 bg-[#1e0a0a] border-b border-[#3d0e0e]">
        <a 
          href="http://localhost:3000" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center justify-between text-xs text-[#e2c076] hover:text-white font-medium transition-colors px-3 py-2 rounded bg-[#3d0e0e]/50 border border-[#e2c076]/30"
        >
          <span className="flex items-center gap-2">
            <Store className="w-4 h-4" /> Live Store View
          </span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <div className="px-3 mb-2 text-[10px] font-bold text-stone-400 uppercase tracking-widest">
          Main Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2.5 rounded text-xs font-semibold tracking-wide transition-all ${
                isActive
                  ? 'bg-[#4a1b1b] text-white border-l-4 border-[#e2c076] shadow-md'
                  : 'text-[#ebd9c8]/80 hover:bg-[#3d0e0e] hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#e2c076]' : 'text-[#ebd9c8]/70'}`} />
                <span>{item.name}</span>
              </div>
              {item.badge !== undefined && item.badge > 0 ? (
                <span className="bg-[#b33d3d] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* Admin Footer Footer */}
      <div className="p-4 border-t border-[#4a1b1b] text-[10px] text-[#ebd9c8]/60 text-center font-serif">
        <p className="text-[#e2c076]">Maharani Sarees Couture</p>
        <p className="mt-0.5">Admin v1.0 • Royal Edition</p>
      </div>
    </aside>
  );
}
