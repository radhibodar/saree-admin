"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Layers, Plus, Edit3, Trash2, Sparkles, X, Check } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Category } from '../../types/admin';

export default function CategoriesPage() {
  const { categories, addCategory, updateCategory, deleteCategory } = useAdmin();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=20');
  const [isFeatured, setIsFeatured] = useState(true);

  const handleOpenAddModal = () => {
    setEditingCat(null);
    setName('');
    setSlug('');
    setImage('https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=20');
    setIsFeatured(true);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (cat: Category) => {
    setEditingCat(cat);
    setName(cat.name);
    setSlug(cat.slug);
    setImage(cat.image);
    setIsFeatured(cat.isFeatured);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slugValue = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (editingCat) {
      updateCategory(editingCat.id, { name, slug: slugValue, image, isFeatured });
    } else {
      addCategory({
        name,
        slug: slugValue,
        productCount: 0,
        image,
        isFeatured
      });
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <Layers className="w-6 h-6 text-[#e2c076]" /> Categories & Occasion Collections
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Organize sarees by type (Patola, Bandhani, Kanjivaram) and festive occasion sections.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076] px-5 py-2.5 rounded text-xs font-bold flex items-center justify-center gap-2 shadow-md uppercase tracking-wider transition-all"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group relative">
            <div className="relative aspect-[16/9] bg-stone-100 overflow-hidden">
              <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute top-3 left-3">
                {cat.isFeatured ? (
                  <span className="bg-[#e2c076] text-[#2b0f0f] text-[9px] font-bold px-2 py-0.5 rounded shadow">
                    FEATURED ON HOMEPAGE
                  </span>
                ) : (
                  <span className="bg-stone-800/80 text-white text-[9px] font-bold px-2 py-0.5 rounded">
                    STANDARD
                  </span>
                )}
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h3 className="font-serif font-bold text-lg text-white leading-tight">{cat.name}</h3>
                <p className="text-[10px] text-[#e2c076] font-mono mt-0.5">/{cat.slug} • {cat.productCount} sarees</p>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 bg-white flex items-center justify-between border-t border-stone-100">
              <span className="text-xs text-stone-500 font-semibold">{cat.productCount} Products Linked</span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEditModal(cat)}
                  className="p-1.5 text-stone-600 hover:text-[#4a1b1b] hover:bg-stone-100 rounded transition-colors"
                  title="Edit Category"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteCategory(cat.id)}
                  className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                  title="Delete Category"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl border border-stone-200 overflow-hidden">
            <div className="bg-[#2b0f0f] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-[#e2c076]">
                {editingCat ? 'Edit Category' : 'Create New Saree Category'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kanjivaram Sarees"
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">URL Slug</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="e.g. kanjivaram-sarees"
                  className="w-full border border-stone-300 p-2 rounded font-mono focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Image Banner URL *</label>
                <input
                  type="url"
                  required
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="accent-[#4a1b1b] w-4 h-4 cursor-pointer"
                />
                <label htmlFor="featured" className="font-bold text-stone-800 cursor-pointer">
                  Feature on Homepage ("Shop By Occasion")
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
                  {editingCat ? 'Save Changes' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
