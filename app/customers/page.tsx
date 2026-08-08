"use client";

import React, { useState } from 'react';
import { Users, Search, Mail, Phone, MapPin, Calendar, ShoppingBag, DollarSign } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function CustomersPage() {
  const { customers } = useAdmin();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <Users className="w-6 h-6 text-[#e2c076]" /> Customer Directory & Accounts
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            View registered customer accounts, total order history, and spending profiles.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex items-center justify-between">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by customer name, email, phone or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded text-xs focus:outline-none focus:border-[#4a1b1b]"
          />
        </div>

        <span className="text-xs text-stone-500 font-semibold">
          Showing {filteredCustomers.length} Verified Accounts
        </span>
      </div>

      {/* Customers Table */}
      <div className="bg-white border border-stone-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#fdfaf6] border-b border-stone-200 text-[#4a1b1b] font-serif font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Customer Name</th>
                <th className="py-3.5 px-4">Contact Info</th>
                <th className="py-3.5 px-4">City</th>
                <th className="py-3.5 px-4">Orders Placed</th>
                <th className="py-3.5 px-4">Total Spent</th>
                <th className="py-3.5 px-4">Member Since</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-stone-50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#2b0f0f] text-[#e2c076] font-serif font-bold text-sm flex items-center justify-center border border-[#e2c076]/40 shrink-0">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-stone-900">{customer.name}</div>
                        <div className="text-[10px] text-emerald-700 font-semibold">Verified Buyer</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-stone-800">
                      <Mail className="w-3.5 h-3.5 text-stone-400" /> {customer.email}
                    </div>
                    <div className="flex items-center gap-1.5 text-stone-500 font-mono text-[11px]">
                      <Phone className="w-3.5 h-3.5 text-stone-400" /> {customer.phone}
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="flex items-center gap-1 text-stone-700">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" /> {customer.city}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-bold text-[#2b0f0f]">
                    <span className="bg-stone-100 border border-stone-200 px-2 py-0.5 rounded text-[11px]">
                      {customer.ordersCount} Orders
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-bold text-[#8e3a3a] text-sm">
                    Rs. {customer.totalSpent.toLocaleString()}
                  </td>

                  <td className="py-3.5 px-4 text-stone-500 font-mono text-[11px]">
                    {customer.registeredAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
