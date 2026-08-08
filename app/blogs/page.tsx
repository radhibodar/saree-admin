"use client";

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { FileText, Plus, Edit3, Trash2, Calendar, User, Eye, X, Upload } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Blog } from '../../types/admin';

export default function BlogsPage() {
  const { blogs, addBlog, updateBlog, deleteBlog } = useAdmin();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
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
    slug: '',
    excerpt: '',
    content: '',
    author: 'Maharani Editorial Team',
    date: '2026-08-01',
    category: 'Craft Heritage',
    image: '',
    published: true
  });

  const handleOpenAddModal = () => {
    setEditingBlog(null);
    setImagePreview('');
    setFormData({
      title: 'Styling Chanderi & Organza Sarees for Summer Weddings',
      slug: 'styling-chanderi-organza-sarees',
      excerpt: 'Learn lightweight draping techniques and color palettes for warm weather occasions.',
      content: 'Chanderi and organza sarees are perfect for summer weddings due to their breathable weave and glossy finish. Pair them with minimal gold jewelry and fresh flowers.',
      author: 'Maharani Editorial Team',
      date: '2026-08-01',
      category: 'Style Guide',
      image: '',
      published: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (blog: Blog) => {
    setEditingBlog(blog);
    setImagePreview(blog.image || '');
    setFormData({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      author: blog.author,
      date: blog.date,
      category: blog.category,
      image: blog.image,
      published: blog.published
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slugValue = formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    
    if (editingBlog) {
      updateBlog(editingBlog.id, { ...formData, slug: slugValue });
    } else {
      addBlog({ ...formData, slug: slugValue });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#2b0f0f] flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#e2c076]" /> Saree Blogs & Editorial Content
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Publish heritage guides, silk care instructions, and saree draping tips.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-[#2b0f0f] text-[#e2c076] hover:bg-[#4a1b1b] border border-[#e2c076] px-5 py-2.5 rounded text-xs font-bold flex items-center justify-center gap-2 shadow-md uppercase tracking-wider transition-all"
        >
          <Plus className="w-4 h-4" /> Publish New Blog
        </button>
      </div>

      {/* Blogs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blogs.map((blog) => (
          <div key={blog.id} className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="relative aspect-[16/9] bg-stone-100 overflow-hidden">
                <Image src={blog.image} alt={blog.title} fill className="object-cover" />
                <div className="absolute top-3 left-3 bg-[#4a1b1b] text-[#e2c076] text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                  {blog.category}
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center gap-4 text-[10px] text-stone-400 font-medium">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> {blog.author}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {blog.date}</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900 leading-snug">{blog.title}</h3>
                <p className="text-xs text-stone-600 line-clamp-2">{blog.excerpt}</p>
              </div>
            </div>

            <div className="p-4 bg-stone-50 border-t border-stone-100 flex items-center justify-between">
              <button
                onClick={() => updateBlog(blog.id, { published: !blog.published })}
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded uppercase ${
                  blog.published ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'
                }`}
              >
                {blog.published ? 'PUBLISHED' : 'DRAFT'}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEditModal(blog)}
                  className="p-1.5 text-stone-600 hover:text-[#4a1b1b] hover:bg-stone-200 rounded"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteBlog(blog.id)}
                  className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Blog Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-xl w-full shadow-2xl border border-stone-200 overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="bg-[#2b0f0f] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-[#e2c076]">
                {editingBlog ? 'Edit Blog Post' : 'Create New Saree Blog'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. The Art of Ajrakh & Patola Handblock Printing"
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Author Name</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="e.g. Craft Heritage, Care Guide, Style Guide"
                    className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Featured Cover Image *</label>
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
                      <div className="relative w-24 h-16 rounded overflow-hidden border border-stone-200 shrink-0 bg-stone-100">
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
                <label className="block font-bold text-stone-700 mb-1">Summary / Excerpt *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Full Article Content</label>
                <textarea
                  rows={5}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full border border-stone-300 p-2 rounded focus:outline-none focus:border-[#4a1b1b]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="publishCheck"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  className="accent-[#4a1b1b] w-4 h-4 cursor-pointer"
                />
                <label htmlFor="publishCheck" className="font-bold text-stone-800 cursor-pointer">
                  Publish Article Immediately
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
                  Save Blog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
