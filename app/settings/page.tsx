"use client";

import React, { useState } from 'react';
import { Settings, Save, Store, Shield, Phone, Mail, MapPin, Percent, Truck } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function SettingsPage() {
  const { settings, updateSettings } = useAdmin();

  const [formData, setFormData] = useState({ ...settings });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <Settings className="w-6 h-6 text-[#e2c076]" /> Store Configuration & Preferences
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Manage store identity, contact info, shipping rules, tax settings, and prepaid discounts.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Store Branding Section */}
        <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-base text-[#2b0f0f] flex items-center gap-2 border-b border-stone-100 pb-3">
            <Store className="w-5 h-5 text-[#e2c076]" /> Store Branding & Identity
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Store Name *</label>
              <input
                type="text"
                required
                value={formData.storeName}
                onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                className="w-full border border-stone-300 p-2.5 rounded focus:outline-none focus:border-[#4a1b1b]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Tagline</label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full border border-stone-300 p-2.5 rounded focus:outline-none focus:border-[#4a1b1b]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Contact Support Email *</label>
              <input
                type="email"
                required
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                className="w-full border border-stone-300 p-2.5 rounded focus:outline-none focus:border-[#4a1b1b]"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Support Phone Helpline *</label>
              <input
                type="text"
                required
                value={formData.supportPhone}
                onChange={(e) => setFormData({ ...formData, supportPhone: e.target.value })}
                className="w-full border border-stone-300 p-2.5 rounded focus:outline-none focus:border-[#4a1b1b]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-bold text-stone-700 mb-1">Physical Store & Fulfillment Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full border border-stone-300 p-2.5 rounded focus:outline-none focus:border-[#4a1b1b]"
              />
            </div>
          </div>
        </div>

        {/* Shipping & Payment Rules */}
        <div className="bg-white border border-stone-200 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-base text-[#2b0f0f] flex items-center gap-2 border-b border-stone-100 pb-3">
            <Truck className="w-5 h-5 text-[#e2c076]" /> Shipping & Offer Rules
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-stone-700 mb-1">Prepaid Order Discount (%)</label>
              <input
                type="number"
                min="0"
                max="50"
                value={formData.prepaidDiscount}
                onChange={(e) => setFormData({ ...formData, prepaidDiscount: Number(e.target.value) })}
                className="w-full border border-stone-300 p-2.5 rounded focus:outline-none focus:border-[#4a1b1b]"
              />
              <p className="text-[10px] text-stone-400 mt-1">Applies 10% discount on online payments</p>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">COD Extra Fee (Rs.)</label>
              <input
                type="number"
                min="0"
                value={formData.codCharge}
                onChange={(e) => setFormData({ ...formData, codCharge: Number(e.target.value) })}
                className="w-full border border-stone-300 p-2.5 rounded focus:outline-none focus:border-[#4a1b1b]"
              />
              <p className="text-[10px] text-stone-400 mt-1">0 for Free COD across India</p>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Currency Symbol</label>
              <input
                type="text"
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                className="w-full border border-stone-300 p-2.5 rounded focus:outline-none focus:border-[#4a1b1b]"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076] px-8 py-3 rounded-lg font-bold text-xs flex items-center gap-2 shadow-lg uppercase tracking-wider transition-all"
          >
            <Save className="w-4 h-4" /> Save Store Settings
          </button>
        </div>
      </form>
    </div>
  );
}
