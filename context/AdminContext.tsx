"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, Order, Category, Banner, Coupon, Customer, Review, Blog, Inquiry, StoreSettings 
} from '../types/admin';
import { 
  initialProducts, initialOrders, initialCategories, initialBanners, 
  initialCoupons, initialCustomers, initialReviews, initialBlogs, 
  initialInquiries, initialSettings 
} from '../data/mockData';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AdminContextType {
  products: Product[];
  orders: Order[];
  categories: Category[];
  banners: Banner[];
  coupons: Coupon[];
  customers: Customer[];
  reviews: Review[];
  blogs: Blog[];
  inquiries: Inquiry[];
  settings: StoreSettings;
  toasts: ToastMessage[];

  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;

  // Products
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Orders
  updateOrderStatus: (id: string, status: Order['orderStatus']) => void;
  updateOrderTracking: (id: string, trackingNumber: string) => void;

  // Categories
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  // Banners
  updateBanner: (id: string, banner: Partial<Banner>) => void;
  addBanner: (banner: Omit<Banner, 'id'>) => void;
  deleteBanner: (id: string) => void;

  // Coupons
  addCoupon: (coupon: Omit<Coupon, 'id' | 'timesUsed'>) => void;
  updateCoupon: (id: string, coupon: Partial<Coupon>) => void;
  deleteCoupon: (id: string) => void;

  // Reviews
  updateReviewStatus: (id: string, status: Review['status']) => void;
  addAdminReply: (id: string, reply: string) => void;

  // Blogs
  addBlog: (blog: Omit<Blog, 'id'>) => void;
  updateBlog: (id: string, blog: Partial<Blog>) => void;
  deleteBlog: (id: string) => void;

  // Inquiries
  updateInquiryStatus: (id: string, status: Inquiry['status']) => void;

  // Settings
  updateSettings: (newSettings: Partial<StoreSettings>) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('maharani_admin_products');
      return saved ? JSON.parse(saved) : initialProducts;
    }
    return initialProducts;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('maharani_admin_orders');
      return saved ? JSON.parse(saved) : initialOrders;
    }
    return initialOrders;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('maharani_admin_categories');
      return saved ? JSON.parse(saved) : initialCategories;
    }
    return initialCategories;
  });

  const [banners, setBanners] = useState<Banner[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('maharani_admin_banners');
      return saved ? JSON.parse(saved) : initialBanners;
    }
    return initialBanners;
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('maharani_admin_coupons');
      return saved ? JSON.parse(saved) : initialCoupons;
    }
    return initialCoupons;
  });

  const [customers] = useState<Customer[]>(initialCustomers);

  const [reviews, setReviews] = useState<Review[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('maharani_admin_reviews');
      return saved ? JSON.parse(saved) : initialReviews;
    }
    return initialReviews;
  });

  const [blogs, setBlogs] = useState<Blog[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('maharani_admin_blogs');
      return saved ? JSON.parse(saved) : initialBlogs;
    }
    return initialBlogs;
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('maharani_admin_inquiries');
      return saved ? JSON.parse(saved) : initialInquiries;
    }
    return initialInquiries;
  });

  const [settings, setSettings] = useState<StoreSettings>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('maharani_admin_settings');
      return saved ? JSON.parse(saved) : initialSettings;
    }
    return initialSettings;
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist to LocalStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('maharani_admin_products', JSON.stringify(products));
    }
  }, [products]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('maharani_admin_orders', JSON.stringify(orders));
    }
  }, [orders]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('maharani_admin_categories', JSON.stringify(categories));
    }
  }, [categories]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('maharani_admin_banners', JSON.stringify(banners));
    }
  }, [banners]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('maharani_admin_coupons', JSON.stringify(coupons));
    }
  }, [coupons]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('maharani_admin_reviews', JSON.stringify(reviews));
    }
  }, [reviews]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('maharani_admin_blogs', JSON.stringify(blogs));
    }
  }, [blogs]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('maharani_admin_inquiries', JSON.stringify(inquiries));
    }
  }, [inquiries]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('maharani_admin_settings', JSON.stringify(settings));
    }
  }, [settings]);

  // Toast Helpers
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Product Actions
  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`
    };
    setProducts(prev => [newProduct, ...prev]);
    showToast(`Product "${productData.name}" created successfully!`);
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
    showToast('Product updated successfully!');
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('Product deleted from catalog.', 'info');
  };

  // Order Actions
  const updateOrderStatus = (id: string, status: Order['orderStatus']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, orderStatus: status } : o));
    showToast(`Order status updated to "${status}".`);
  };

  const updateOrderTracking = (id: string, trackingNumber: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, trackingNumber } : o));
    showToast('Tracking number assigned.');
  };

  // Category Actions
  const addCategory = (categoryData: Omit<Category, 'id'>) => {
    const newCat: Category = {
      ...categoryData,
      id: `cat-${Date.now()}`
    };
    setCategories(prev => [...prev, newCat]);
    showToast(`Category "${categoryData.name}" added.`);
  };

  const updateCategory = (id: string, updated: Partial<Category>) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updated } : c));
    showToast('Category updated.');
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    showToast('Category removed.', 'info');
  };

  // Banner Actions
  const updateBanner = (id: string, updated: Partial<Banner>) => {
    setBanners(prev => prev.map(b => b.id === id ? { ...b, ...updated } : b));
    showToast('Banner settings saved.');
  };

  const addBanner = (bannerData: Omit<Banner, 'id'>) => {
    const newBanner: Banner = { ...bannerData, id: `ban-${Date.now()}` };
    setBanners(prev => [...prev, newBanner]);
    showToast('New promotional banner created.');
  };

  const deleteBanner = (id: string) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    showToast('Banner removed.', 'info');
  };

  // Coupon Actions
  const addCoupon = (couponData: Omit<Coupon, 'id' | 'timesUsed'>) => {
    const newCoupon: Coupon = { ...couponData, id: `cpn-${Date.now()}`, timesUsed: 0 };
    setCoupons(prev => [...prev, newCoupon]);
    showToast(`Coupon "${couponData.code}" generated.`);
  };

  const updateCoupon = (id: string, updated: Partial<Coupon>) => {
    setCoupons(prev => prev.map(c => c.id === id ? { ...c, ...updated } : c));
    showToast('Coupon code modified.');
  };

  const deleteCoupon = (id: string) => {
    setCoupons(prev => prev.filter(c => c.id !== id));
    showToast('Coupon code deleted.', 'info');
  };

  // Review Actions
  const updateReviewStatus = (id: string, status: Review['status']) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    showToast(`Review marked as ${status}.`);
  };

  const addAdminReply = (id: string, reply: string) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, adminReply: reply } : r));
    showToast('Reply added to review.');
  };

  // Blog Actions
  const addBlog = (blogData: Omit<Blog, 'id'>) => {
    const newBlog: Blog = { ...blogData, id: `blog-${Date.now()}` };
    setBlogs(prev => [newBlog, ...prev]);
    showToast('New blog article published.');
  };

  const updateBlog = (id: string, updated: Partial<Blog>) => {
    setBlogs(prev => prev.map(b => b.id === id ? { ...b, ...updated } : b));
    showToast('Blog article updated.');
  };

  const deleteBlog = (id: string) => {
    setBlogs(prev => prev.filter(b => b.id !== id));
    showToast('Blog deleted.', 'info');
  };

  // Inquiry Actions
  const updateInquiryStatus = (id: string, status: Inquiry['status']) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
    showToast(`Inquiry status updated to ${status}.`);
  };

  // Settings Action
  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    showToast('Store settings updated successfully!');
  };

  return (
    <AdminContext.Provider value={{
      products, orders, categories, banners, coupons, customers, reviews,
      blogs, inquiries, settings, toasts, showToast, removeToast,
      addProduct, updateProduct, deleteProduct,
      updateOrderStatus, updateOrderTracking,
      addCategory, updateCategory, deleteCategory,
      updateBanner, addBanner, deleteBanner,
      addCoupon, updateCoupon, deleteCoupon,
      updateReviewStatus, addAdminReply,
      addBlog, updateBlog, deleteBlog,
      updateInquiryStatus, updateSettings
    }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within an AdminProvider');
  return context;
};
