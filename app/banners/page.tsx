"use client";

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { ImageIcon, Plus, Edit3, Trash2, Megaphone, Check, X, Upload } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Banner } from '../../types/admin';

export default function BannersPage() {
  const { banners, updateBanner, addBanner, deleteBanner, settings, updateSettings } = useAdmin();

  const [noticeInput, setNoticeInput] = useState(settings.noticeText);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (file: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setImagePreview(result);
      setFormData(prev => ({ ...prev, image: result }));
    };
    reader.readAsDataURL(file);
  };

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    image: '',
    offerText: '60% OFF',
    ctaText: 'SHOP NOW',
    link: '/shop',
    type: 'promo' as Banner['type'],
    active: true
  });

  const handleSaveNotice = () => {
    updateSettings({ noticeText: noticeInput });
  };

  const handleOpenAddModal = () => {
    setEditingBanner(null);
    setImagePreview('');
    setFormData({
      title: 'Monsoon OFFER IS LIVE',
      subtitle: 'UP TO 60% OFF on Festive Saree Collections',
      image: '',
      offerText: '60% OFF',
      ctaText: 'SHOP NOW',
      link: '/sale',
      type: 'monsoon',
      active: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (banner: Banner) => {
    setEditingBanner(banner);
    setImagePreview(banner.image || '');
    setFormData({
      title: banner.title,
      subtitle: banner.subtitle,
      image: banner.image,
      offerText: banner.offerText,
      ctaText: banner.ctaText,
      link: banner.link,
      type: banner.type,
      active: banner.active
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBanner) {
      updateBanner(editingBanner.id, formData);
    } else {
      addBanner(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-[#e2c076]" /> Banners & Promotional Offers
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Configure homepage hero sliders, top bar announcement texts, and Monsoon 60% OFF offers.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076] px-5 py-2.5 rounded text-xs font-bold flex items-center justify-center gap-2 shadow-md uppercase tracking-wider transition-all"
        >
          <Plus className="w-4 h-4" /> Create Offer Banner
        </button>
      </div>

      {/* Top Header Notice Bar Settings */}
      <div className="bg-[#fdfaf6] border border-[#e2c076]/40 p-6 rounded-xl space-y-3">
        <h3 className="font-serif font-bold text-base text-[#2b0f0f] flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-[#b33d3d]" /> Top Header Announcement Bar Text
        </h3>
        <p className="text-xs text-stone-600">
          This text appears at the very top of the Maharani Sarees customer site.
        </p>

        <div className="flex items-center gap-3">
          <input
            type="text"
            value={noticeInput}
            onChange={(e) => setNoticeInput(e.target.value)}
            placeholder="e.g. Free Shipping On All Over India | COD Available"
            className="flex-1 border border-stone-300 p-2.5 rounded text-xs bg-white focus:outline-none focus:border-[#4a1b1b]"
          />
          <button
            onClick={handleSaveNotice}
            className="bg-[#2b0f0f] text-[#e2c076] px-5 py-2.5 rounded font-bold text-xs uppercase tracking-wider shadow"
          >
            Update Notice
          </button>
        </div>
      </div>

      {/* Banners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.filter(b => b.type !== 'topbar').map((banner) => (
          <div key={banner.id} className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              {/* Banner Image Preview */}
              <div className="relative aspect-[21/9] bg-stone-100 overflow-hidden">
                <Image src={banner.image} alt={banner.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-center text-white">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[#e2c076]">{banner.offerText}</span>
                  <h3 className="font-serif font-bold text-2xl text-white mt-1">{banner.title}</h3>
                  <p className="text-xs text-stone-200">{banner.subtitle}</p>
                </div>

                <div className="absolute top-3 right-3">
                  <button
                    onClick={() => updateBanner(banner.id, { active: !banner.active })}
                    className={`px-3 py-1 rounded text-[10px] font-bold uppercase transition-colors shadow ${
                      banner.active ? 'bg-emerald-600 text-white' : 'bg-stone-700 text-stone-300'
                    }`}
                  >
                    {banner.active ? 'ACTIVE' : 'INACTIVE'}
                  </button>
                </div>
              </div>
            </div>

            {/* Banner Metadata & Actions */}
            <div className="p-4 bg-white flex items-center justify-between border-t border-stone-100 text-xs">
              <div className="flex items-center gap-2 text-stone-500">
                <span className="font-bold text-[#4a1b1b] uppercase">CTA: {banner.ctaText}</span>
                <span>•</span>
                <span className="font-mono text-[10px]">{banner.link}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEditModal(banner)}
                  className="p-1.5 text-stone-600 hover:text-[#4a1b1b] hover:bg-stone-100 rounded"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteBanner(banner.id)}
                  className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Banner Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full shadow-2xl border border-stone-200 overflow-hidden">
            <div className="bg-[#2b0f0f] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-[#e2c076]">
                {editingBanner ? 'Edit Offer Banner' : 'Create New Offer Banner'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Banner Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Monsoon OFFER IS LIVE"
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Subtitle / Details</label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="e.g. UP TO 60% OFF on Festive Collections"
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Banner Image *</label>
                <div
                  onClick={() => imageInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file && file.type.startsWith('image/')) handleImageUpload(file);
                  }}
                  className="relative w-full border-2 border-dashed border-stone-300 rounded-lg p-4 cursor-pointer hover:border-[#4a1b1b] hover:bg-stone-50 transition-all group"
                >
                  {imagePreview ? (
                    <div className="flex items-center gap-4">
                      <div className="relative w-28 h-16 rounded overflow-hidden border border-stone-200 shrink-0 bg-stone-100">
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                      <div className="text-xs text-stone-500">
                        <p className="font-bold text-stone-700 mb-1">Image selected ✓</p>
                        <p>Click or drag a new image to replace</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-4 gap-2 text-stone-400 group-hover:text-[#4a1b1b]">
                      <Upload className="w-8 h-8" />
                      <p className="text-xs font-bold">Click to browse or drag &amp; drop</p>
                      <p className="text-[10px]">JPG, PNG, WEBP supported</p>
                    </div>
                  )}
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageUpload(file);
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Highlight Tag</label>
                  <input
                    type="text"
                    value={formData.offerText}
                    onChange={(e) => setFormData({ ...formData, offerText: e.target.value })}
                    placeholder="e.g. 60% OFF"
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Button CTA Text</label>
                  <input
                    type="text"
                    value={formData.ctaText}
                    onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
                    placeholder="e.g. SHOP NOW"
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="bannerActive"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="accent-[#4a1b1b] w-4 h-4 cursor-pointer"
                />
                <label htmlFor="bannerActive" className="font-bold text-stone-800 cursor-pointer">
                  Activate Banner Live on Site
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
                  Save Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
