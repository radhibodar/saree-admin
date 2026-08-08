"use client";

import React, { useState } from 'react';
import { Ticket, Plus, Edit3, Trash2, Copy, Check, X } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Coupon } from '../../types/admin';

export default function CouponsPage() {
  const { coupons, addCoupon, updateCoupon, deleteCoupon, showToast } = useAdmin();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  const [formData, setFormData] = useState({
    code: '',
    discountType: 'percentage' as Coupon['discountType'],
    discountValue: 10,
    minOrderValue: 1500,
    expiryDate: '2026-12-31',
    usageLimit: 200,
    active: true
  });

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast(`Copied coupon "${code}" to clipboard!`);
  };

  const handleOpenAddModal = () => {
    setEditingCoupon(null);
    setFormData({
      code: `MAHARANI${Math.floor(10 + Math.random() * 90)}`,
      discountType: 'percentage',
      discountValue: 15,
      minOrderValue: 2000,
      expiryDate: '2026-12-31',
      usageLimit: 300,
      active: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (coupon: Coupon) => {
    setEditingCoupon(coupon);
    setFormData({
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      minOrderValue: coupon.minOrderValue,
      expiryDate: coupon.expiryDate,
      usageLimit: coupon.usageLimit,
      active: coupon.active
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCoupon) {
      updateCoupon(editingCoupon.id, formData);
    } else {
      addCoupon(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <Ticket className="w-6 h-6 text-[#e2c076]" /> Coupons & Discount Codes
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Create promotional coupon codes for prepaid discounts, festive sales, and special offers.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076] px-5 py-2.5 rounded text-xs font-bold flex items-center justify-center gap-2 shadow-md uppercase tracking-wider transition-all"
        >
          <Plus className="w-4 h-4" /> Create Promo Coupon
        </button>
      </div>

      {/* Coupons Table */}
      <div className="bg-white border border-stone-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#fdfaf6] border-b border-stone-200 text-[#4a1b1b] font-serif font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Coupon Code</th>
                <th className="py-3.5 px-4">Discount</th>
                <th className="py-3.5 px-4">Min Order Value</th>
                <th className="py-3.5 px-4">Usage Limit / Used</th>
                <th className="py-3.5 px-4">Expiry Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium">
              {coupons.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-stone-50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-sm text-[#2b0f0f]">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#fdfaf6] border border-[#e2c076]/60 text-[#4a1b1b] px-2.5 py-1 rounded">
                        {coupon.code}
                      </span>
                      <button
                        onClick={() => handleCopyCode(coupon.code)}
                        className="text-stone-400 hover:text-[#4a1b1b]"
                        title="Copy Code"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-bold text-[#b33d3d] text-sm">
                    {coupon.discountType === 'percentage' ? `${coupon.discountValue}% OFF` : `Rs. ${coupon.discountValue} OFF`}
                  </td>

                  <td className="py-3.5 px-4 text-stone-700">
                    Rs. {coupon.minOrderValue.toLocaleString()}
                  </td>

                  <td className="py-3.5 px-4 text-stone-600">
                    <span className="font-bold text-[#2b0f0f]">{coupon.timesUsed}</span> / {coupon.usageLimit} uses
                  </td>

                  <td className="py-3.5 px-4 text-stone-500 font-mono text-[11px]">
                    {coupon.expiryDate}
                  </td>

                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => updateCoupon(coupon.id, { active: !coupon.active })}
                      className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-colors ${
                        coupon.active ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      {coupon.active ? 'Active' : 'Inactive'}
                    </button>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEditModal(coupon)}
                        className="p-1.5 text-stone-600 hover:text-[#4a1b1b] hover:bg-stone-100 rounded"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteCoupon(coupon.id)}
                        className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Coupon Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl border border-stone-200 overflow-hidden">
            <div className="bg-[#2b0f0f] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-[#e2c076]">
                {editingCoupon ? 'Edit Coupon Code' : 'Generate New Coupon Code'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  placeholder="e.g. FESTIVE20"
                  className="w-full border border-stone-300 p-2 rounded font-mono font-bold uppercase focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Discount Type</label>
                  <select
                    value={formData.discountType}
                    onChange={(e) => setFormData({ ...formData, discountType: e.target.value as any })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (Rs.)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Discount Value *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.discountValue}
                    onChange={(e) => setFormData({ ...formData, discountValue: Number(e.target.value) })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Min Order Value (Rs.)</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.minOrderValue}
                    onChange={(e) => setFormData({ ...formData, minOrderValue: Number(e.target.value) })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Max Usage Limit</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.usageLimit}
                    onChange={(e) => setFormData({ ...formData, usageLimit: Number(e.target.value) })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Expiry Date *</label>
                <input
                  type="date"
                  required
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="couponActive"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="accent-[#4a1b1b] w-4 h-4 cursor-pointer"
                />
                <label htmlFor="couponActive" className="font-bold text-stone-800 cursor-pointer">
                  Coupon Code Enabled
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded text-stone-600 hover:bg-stone-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076] px-5 py-2 rounded font-bold uppercase tracking-wider"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
