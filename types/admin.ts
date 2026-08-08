export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  fabric: string;
  price: number;
  oldPrice: number;
  stock: number;
  image: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  badge?: 'NEW' | 'SOLD OUT' | 'BESTSELLER' | 'EXCLUSIVE';
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  description: string;
  isFeatured: boolean;
  occasion?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: 'Prepaid' | 'COD';
  paymentStatus: 'Paid' | 'Pending';
  orderStatus: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
  trackingNumber?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  productCount: number;
  image: string;
  isFeatured: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  offerText: string;
  ctaText: string;
  link: string;
  type: 'hero' | 'promo' | 'monsoon' | 'topbar';
  active: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  expiryDate: string;
  usageLimit: number;
  timesUsed: number;
  active: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  registeredAt: string;
}

export interface Review {
  id: string;
  productName: string;
  customerName: string;
  rating: number;
  text: string;
  date: string;
  isVerified: boolean;
  status: 'Approved' | 'Pending' | 'Rejected';
  adminReply?: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  published: boolean;
}

export interface Inquiry {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  status: 'Unread' | 'Resolved';
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  contactEmail: string;
  supportPhone: string;
  address: string;
  currency: string;
  noticeText: string;
  freeShippingThreshold: number;
  codCharge: number;
  prepaidDiscount: number;
}
