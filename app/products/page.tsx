"use client";

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  Star, 
  X, 
  Check, 
  Tag, 
  Sparkles, 
  AlertTriangle,
  Eye,
  Upload,
  ImageIcon
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Product } from '../../types/admin';

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useAdmin();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFabric, setSelectedFabric] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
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

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: 'Silk Saree',
    fabric: 'Pure Silk',
    price: 1999,
    oldPrice: 4999,
    stock: 25,
    image: '',
    badge: 'NEW' as Product['badge'],
    status: 'In Stock' as Product['status'],
    description: '',
    occasion: 'Festive',
    isFeatured: true
  });

  const categories = ['All', 'Patola Saree', 'Bandhani Saree', 'Silk Saree', 'Ajrakh Saree', 'Organza Saree', 'Chanderi Saree', 'Dupattas'];
  const fabrics = ['All', 'Modal Silk', 'Pure Silk', 'Kanjivaram Silk', 'Chanderi Silk', 'Art Silk', 'Pure Organza'];

  // Filter products
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesFabric = selectedFabric === 'All' || p.fabric === selectedFabric;
    return matchesSearch && matchesCategory && matchesFabric;
  });

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setImagePreview('');
    setFormData({
      name: '',
      sku: `MS-SAR-${Math.floor(100 + Math.random() * 900)}`,
      category: 'Patola Saree',
      fabric: 'Modal Silk',
      price: 2499,
      oldPrice: 5999,
      stock: 30,
      image: '',
      badge: 'NEW',
      status: 'In Stock',
      description: 'Handcrafted luxury saree featuring traditional weaving techniques and rich border detailing.',
      occasion: 'Festive',
      isFeatured: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setImagePreview(product.image || '');
    setFormData({
      name: product.name,
      sku: product.sku,
      category: product.category,
      fabric: product.fabric,
      price: product.price,
      oldPrice: product.oldPrice,
      stock: product.stock,
      image: product.image,
      badge: product.badge,
      status: product.status,
      description: product.description,
      occasion: product.occasion || 'Festive',
      isFeatured: product.isFeatured
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const productPayload = {
      name: formData.name,
      sku: formData.sku,
      category: formData.category,
      fabric: formData.fabric,
      price: Number(formData.price),
      oldPrice: Number(formData.oldPrice),
      stock: Number(formData.stock),
      image: formData.image,
      images: [formData.image],
      rating: editingProduct ? editingProduct.rating : 4.9,
      reviewsCount: editingProduct ? editingProduct.reviewsCount : 12,
      badge: formData.badge,
      status: Number(formData.stock) <= 0 ? 'Out of Stock' : Number(formData.stock) < 10 ? 'Low Stock' : 'In Stock' as Product['status'],
      description: formData.description,
      isFeatured: formData.isFeatured,
      occasion: formData.occasion
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productPayload);
    } else {
      addProduct(productPayload);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <Tag className="w-6 h-6 text-[#e2c076]" /> Sarees & Products Catalog
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Manage your inventory, prices, stock levels, and badges across all saree categories.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076] px-5 py-2.5 rounded text-xs font-bold flex items-center justify-center gap-2 shadow-md uppercase tracking-wider transition-all"
        >
          <Plus className="w-4 h-4" /> Add New Saree
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title or SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded text-xs focus:outline-none focus:border-[#4a1b1b]"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 custom-scrollbar">
          <Filter className="w-4 h-4 text-stone-400 shrink-0" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#4a1b1b] text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white border border-stone-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#fdfaf6] border-b border-stone-200 text-[#4a1b1b] font-serif font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Saree Product</th>
                <th className="py-3.5 px-4">SKU</th>
                <th className="py-3.5 px-4">Category & Fabric</th>
                <th className="py-3.5 px-4">Price / Discount</th>
                <th className="py-3.5 px-4">Stock Status</th>
                <th className="py-3.5 px-4">Rating</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-stone-500 text-xs">
                    No saree products found matching your search.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const discountPercent = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

                  return (
                    <tr key={product.id} className="hover:bg-stone-50 transition-colors">
                      {/* Product Name & Image */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-16 bg-stone-100 rounded overflow-hidden shrink-0 border border-stone-200">
                            <Image src={product.image} alt={product.name} fill className="object-cover" />
                            {product.badge && (
                              <span className="absolute top-0 right-0 bg-[#4a1b1b] text-[#e2c076] text-[8px] font-bold px-1 rounded-bl">
                                {product.badge}
                              </span>
                            )}
                          </div>
                          <div className="max-w-xs">
                            <h4 className="font-bold text-stone-900 font-sans leading-tight line-clamp-2">{product.name}</h4>
                            <p className="text-[10px] text-stone-400 mt-0.5">{product.occasion || 'Festive Wear'}</p>
                          </div>
                        </div>
                      </td>

                      {/* SKU */}
                      <td className="py-3.5 px-4 font-mono font-bold text-stone-700 text-[11px]">
                        {product.sku}
                      </td>

                      {/* Category & Fabric */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#4a1b1b]">{product.category}</div>
                        <div className="text-[10px] text-stone-500">{product.fabric}</div>
                      </td>

                      {/* Price & Discount */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#b33d3d] text-sm">Rs. {product.price.toLocaleString()}</div>
                        {product.oldPrice > product.price && (
                          <div className="flex items-center gap-1.5 text-[10px]">
                            <span className="line-through text-stone-400">Rs. {product.oldPrice.toLocaleString()}</span>
                            <span className="text-emerald-700 font-bold bg-emerald-50 px-1 rounded">
                              {discountPercent}% OFF
                            </span>
                          </div>
                        )}
                      </td>

                      {/* Stock Status */}
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          product.stock > 10 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : product.stock > 0 
                            ? 'bg-amber-100 text-amber-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            product.stock > 10 ? 'bg-emerald-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-red-500'
                          }`}></span>
                          {product.stock > 0 ? `${product.stock} in Stock` : 'Out of Stock'}
                        </span>
                      </td>

                      {/* Rating */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{product.rating}</span>
                          <span className="text-stone-400 font-normal text-[10px]">({product.reviewsCount})</span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenEditModal(product)}
                            className="p-1.5 text-stone-600 hover:text-[#4a1b1b] hover:bg-stone-100 rounded transition-colors"
                            title="Edit Product"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
            {/* Modal Header */}
            <div className="bg-[#2b0f0f] text-white px-6 py-4 flex items-center justify-between sticky top-0 z-10">
              <h3 className="font-serif font-bold text-lg text-[#e2c076] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#e2c076]" />
                {editingProduct ? 'Edit Saree Details' : 'Add New Saree Product'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Product Title / Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Majesty Rani And Cream Patola Ajrakh Real Mirror Modal Silk Saree"
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">SKU Code *</label>
                  <input
                    type="text"
                    required
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full border border-stone-300 p-2 rounded font-mono focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  >
                    {categories.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Fabric Material *</label>
                  <select
                    value={formData.fabric}
                    onChange={(e) => setFormData({ ...formData, fabric: e.target.value })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  >
                    {fabrics.filter(f => f !== 'All').map(fab => (
                      <option key={fab} value={fab}>{fab}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Occasion</label>
                  <input
                    type="text"
                    value={formData.occasion}
                    onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                    placeholder="e.g. Festive, Wedding, Bridal, Party Wear"
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Selling Price (Rs.) *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Original Price (Rs.)</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.oldPrice}
                    onChange={(e) => setFormData({ ...formData, oldPrice: Number(e.target.value) })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Special Badge</label>
                  <select
                    value={formData.badge || ''}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value ? (e.target.value as any) : undefined })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  >
                    <option value="">None</option>
                    <option value="NEW">NEW</option>
                    <option value="EXCLUSIVE">EXCLUSIVE</option>
                    <option value="BESTSELLER">BESTSELLER</option>
                    <option value="SOLD OUT">SOLD OUT</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Product Image *</label>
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
                      <div className="relative w-20 h-24 rounded overflow-hidden border border-stone-200 shrink-0 bg-stone-100">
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

              <div>
                <label className="block font-bold text-stone-700 mb-1">Product Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Details about weave, border, blouse piece, length, and wash care instructions..."
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              {/* Modal Buttons */}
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
                  className="bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076] px-6 py-2 rounded font-bold uppercase tracking-wider"
                >
                  {editingProduct ? 'Save Changes' : 'Create Saree'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
