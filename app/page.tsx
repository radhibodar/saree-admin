"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  DollarSign, 
  ShoppingBag, 
  ShoppingCart, 
  Users, 
  Plus, 
  ArrowUpRight, 
  TrendingUp, 
  ChevronRight,
  Sparkles,
  PackageCheck,
  Clock,
  Eye,
  Star
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import StatsCard from '../components/StatsCard';

export default function Dashboard() {
  const { products, orders, customers, updateOrderStatus } = useAdmin();

  // Metrics Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const totalProductsCount = products.reduce((sum, p) => sum + p.stock, 0);
  const totalCustomersCount = customers.length;

  const recentOrders = orders.slice(0, 5);
  const topProducts = products.slice(0, 4);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Banner & Welcome */}
      <div className="bg-gradient-to-r from-[#2b0f0f] via-[#4a1b1b] to-[#3d0e0e] rounded-xl p-6 text-white shadow-lg border border-[#e2c076]/30 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 z-10">
          <div className="flex items-center gap-2 text-[#e2c076] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" /> Royal Luxury Dashboard
          </div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-white">
            Welcome to Maharani Sarees Control Panel
          </h1>
          <p className="text-xs text-[#ebd9c8]/80 max-w-xl leading-relaxed">
            Monitor real-time sales performance, manage Patola, Kanjivaram, Bandhani & Silk saree collections, fulfill customer orders, and update store promotions.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 z-10">
          <Link
            href="/products"
            className="bg-[#e2c076] text-[#2b0f0f] px-4 py-2.5 rounded font-bold text-xs hover:bg-white transition-colors flex items-center gap-2 shadow-md uppercase tracking-wider"
          >
            <Plus className="w-4 h-4" /> Add New Saree
          </Link>
          <Link
            href="/orders"
            className="bg-[#4a1b1b] border border-[#e2c076]/40 text-white px-4 py-2.5 rounded font-bold text-xs hover:bg-[#3d0e0e] transition-colors flex items-center gap-2 uppercase tracking-wider"
          >
            <ShoppingCart className="w-4 h-4 text-[#e2c076]" /> View Orders
          </Link>
        </div>

        {/* Decorative background logo */}
        <div className="absolute right-[-40px] bottom-[-40px] opacity-10 text-white font-serif text-[180px] font-bold select-none pointer-events-none">
          M
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard
          title="Total Revenue"
          value={`Rs. ${totalRevenue.toLocaleString()}`}
          subtext="Updated live from completed sales"
          icon={DollarSign}
          trend="+18.4% vs last month"
          trendType="up"
        />
        <StatsCard
          title="Total Orders"
          value={totalOrdersCount}
          subtext="Includes Prepaid & COD orders"
          icon={ShoppingCart}
          trend="+12 new today"
          trendType="up"
        />
        <StatsCard
          title="Inventory Sarees"
          value={totalProductsCount}
          subtext={`${products.length} saree models listed`}
          icon={ShoppingBag}
          trend="In Stock"
          trendType="neutral"
        />
        <StatsCard
          title="Active Customers"
          value={totalCustomersCount}
          subtext="Verified customer accounts"
          icon={Users}
          trend="+8.2% conversion"
          trendType="up"
        />
      </div>

      {/* Sales Trend Chart & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart Bar Simulation */}
        <div className="lg:col-span-2 bg-white border border-stone-200 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-serif font-bold text-[#2b0f0f]">Monthly Sales & Revenue Trend</h2>
              <p className="text-xs text-stone-500">Revenue stats for saree orders across regions</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-stone-600 bg-stone-100 px-3 py-1 rounded">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> +24% YoY Growth
            </div>
          </div>

          {/* Bar Chart Visual */}
          <div className="h-64 flex items-end justify-between gap-3 pt-8 pb-2 px-2 border-b border-stone-100">
            {[
              { month: 'Jan', val: 65, label: '₹65,000' },
              { month: 'Feb', val: 45, label: '₹45,000' },
              { month: 'Mar', val: 80, label: '₹80,000' },
              { month: 'Apr', val: 55, label: '₹55,000' },
              { month: 'May', val: 95, label: '₹95,000' },
              { month: 'Jun', val: 75, label: '₹75,000' },
              { month: 'Jul', val: 110, label: '₹1,10,000' },
              { month: 'Aug', val: 124, label: '₹1,24,500' }
            ].map((bar, i) => (
              <div key={bar.month} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <div className="opacity-0 group-hover:opacity-100 text-[10px] font-bold text-[#2b0f0f] transition-opacity bg-[#fdfaf6] border border-[#e2c076] px-1.5 py-0.5 rounded shadow">
                  {bar.label}
                </div>
                <div 
                  className={`w-full rounded-t transition-all duration-500 ${
                    i === 7 ? 'bg-gradient-to-t from-[#4a1b1b] to-[#e2c076]' : 'bg-[#4a1b1b]/80 group-hover:bg-[#4a1b1b]'
                  }`}
                  style={{ height: `${(bar.val / 130) * 100}%` }}
                />
                <span className="text-[11px] font-semibold text-stone-600">{bar.month}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-stone-500 mt-4">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-gradient-to-r from-[#4a1b1b] to-[#e2c076]"></span> Current Month Peak Season (Monsoon Offer)
            </span>
            <span className="font-bold text-[#2b0f0f]">Avg Order Value: Rs. 2,450</span>
          </div>
        </div>

        {/* Quick Management Shortcuts */}
        <div className="bg-white border border-stone-200 rounded-lg p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-base font-serif font-bold text-[#2b0f0f] mb-1">Quick Admin Actions</h2>
            <p className="text-xs text-stone-500 mb-6">Frequently used store controls</p>

            <div className="space-y-3">
              <Link
                href="/products"
                className="flex items-center justify-between p-3 rounded bg-stone-50 hover:bg-[#fdfaf6] border border-stone-200 hover:border-[#e2c076] text-xs font-bold text-[#2b0f0f] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#2b0f0f] text-[#e2c076] flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <span>Add Saree Product</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-[#4a1b1b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="/banners"
                className="flex items-center justify-between p-3 rounded bg-stone-50 hover:bg-[#fdfaf6] border border-stone-200 hover:border-[#e2c076] text-xs font-bold text-[#2b0f0f] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#2b0f0f] text-[#e2c076] flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span>Update Monsoon Banners</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-[#4a1b1b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="/coupons"
                className="flex items-center justify-between p-3 rounded bg-stone-50 hover:bg-[#fdfaf6] border border-stone-200 hover:border-[#e2c076] text-xs font-bold text-[#2b0f0f] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#2b0f0f] text-[#e2c076] flex items-center justify-center">
                    <PackageCheck className="w-4 h-4" />
                  </div>
                  <span>Generate Coupon Code</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-[#4a1b1b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="/settings"
                className="flex items-center justify-between p-3 rounded bg-stone-50 hover:bg-[#fdfaf6] border border-stone-200 hover:border-[#e2c076] text-xs font-bold text-[#2b0f0f] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#2b0f0f] text-[#e2c076] flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  <span>Header Notice Bar</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-[#4a1b1b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-100 bg-[#fdfaf6] p-3 rounded border border-[#e2c076]/40 text-center">
            <span className="text-[10px] uppercase font-bold text-[#4a1b1b] tracking-wider block">Live Delivery Status</span>
            <span className="text-xs text-emerald-700 font-semibold">98.5% On-Time Delivery across India</span>
          </div>
        </div>
      </div>

      {/* Recent Orders & Top Sarees Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white border border-stone-200 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-serif font-bold text-[#2b0f0f]">Recent Saree Orders</h2>
              <p className="text-xs text-stone-500">Live order processing feed</p>
            </div>
            <Link href="/orders" className="text-xs font-bold text-[#8e3a3a] hover:text-[#2b0f0f] flex items-center gap-1">
              View All Orders <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4">Order #</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#2b0f0f]">{order.orderNumber}</td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-stone-900">{order.customerName}</div>
                      <div className="text-[10px] text-stone-400">{order.city}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                        order.paymentMethod === 'Prepaid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {order.paymentMethod} ({order.paymentStatus})
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-[#8e3a3a]">Rs. {order.total.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                        className={`text-[10px] font-bold px-2 py-1 rounded border focus:outline-none cursor-pointer ${
                          order.orderStatus === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' :
                          order.orderStatus === 'Shipped' ? 'bg-blue-50 text-blue-700 border-blue-300' :
                          order.orderStatus === 'Processing' ? 'bg-purple-50 text-purple-700 border-purple-300' :
                          'bg-amber-50 text-amber-700 border-amber-300'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link href="/orders" className="text-stone-400 hover:text-[#2b0f0f] inline-block p-1">
                        <Eye className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Selling Sarees Leaderboard */}
        <div className="bg-white border border-stone-200 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-serif font-bold text-[#2b0f0f]">Top Selling Sarees</h2>
              <p className="text-xs text-stone-500">Popular items this month</p>
            </div>
            <Link href="/products" className="text-xs font-bold text-[#8e3a3a] hover:text-[#2b0f0f]">
              Manage Catalog
            </Link>
          </div>

          <div className="space-y-4">
            {topProducts.map((product) => (
              <div key={product.id} className="flex items-center gap-3 p-2.5 rounded hover:bg-stone-50 border border-stone-100 transition-all">
                <div className="relative w-12 h-14 bg-stone-100 rounded overflow-hidden shrink-0">
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-stone-900 truncate">{product.name}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-stone-500 mt-0.5">
                    <span className="font-semibold text-[#8e3a3a]">Rs. {product.price}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5 text-amber-500">
                      <Star className="w-3 h-3 fill-amber-400" /> {product.rating} ({product.reviewsCount})
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    {product.stock} in stock
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
