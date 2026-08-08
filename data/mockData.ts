import { Product, Order, Category, Banner, Coupon, Customer, Review, Blog, Inquiry, StoreSettings } from '../types/admin';

export const initialProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Majesty Rani And Cream Patola Ajrakh Real Mirror Modal Silk Saree',
    sku: 'MS-PAT-001',
    category: 'Patola Saree',
    fabric: 'Modal Silk',
    price: 1999,
    oldPrice: 5000,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=1',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=1',
      'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=2'
    ],
    rating: 4.9,
    reviewsCount: 29,
    badge: 'EXCLUSIVE',
    status: 'In Stock',
    description: 'Patola Ajrakh saree in modal silk with real mirror work and traditional handblock printing. Includes matching Bandhni blouse.',
    isFeatured: true,
    occasion: 'Festive'
  },
  {
    id: 'prod-2',
    name: 'Eloquence Royal Blue Handloom Pure Silk Saree',
    sku: 'MS-SILK-002',
    category: 'Silk Saree',
    fabric: 'Pure Silk',
    price: 2699,
    oldPrice: 5699,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=3',
    images: [
      'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=3'
    ],
    rating: 4.8,
    reviewsCount: 61,
    badge: 'BESTSELLER',
    status: 'In Stock',
    description: 'Royal blue handloom silk saree with intricate golden zari work along the borders.',
    isFeatured: true,
    occasion: 'Wedding'
  },
  {
    id: 'prod-3',
    name: 'Kanjivaram Red & Gold Zari Weave Saree',
    sku: 'MS-KAN-003',
    category: 'Silk Saree',
    fabric: 'Kanjivaram Silk',
    price: 3499,
    oldPrice: 7999,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=4',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=4'
    ],
    rating: 5.0,
    reviewsCount: 42,
    badge: 'NEW',
    status: 'In Stock',
    description: 'Authentic Kanjivaram red bridal saree rich with pure gold dipped zari work.',
    isFeatured: true,
    occasion: 'Bridal'
  },
  {
    id: 'prod-4',
    name: 'Chanderi Gold Tissue Light Weight Designer Saree',
    sku: 'MS-CHA-004',
    category: 'Chanderi Saree',
    fabric: 'Chanderi Silk',
    price: 1899,
    oldPrice: 3999,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=5',
    images: [
      'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=5'
    ],
    rating: 4.7,
    reviewsCount: 19,
    badge: undefined,
    status: 'Low Stock',
    description: 'Elegantly light Chanderi tissue saree with shimmering gold highlights.',
    isFeatured: false,
    occasion: 'Party Wear'
  },
  {
    id: 'prod-5',
    name: 'Bandhani Heritage Marron Silk Tie & Dye Saree',
    sku: 'MS-BAN-005',
    category: 'Bandhani Saree',
    fabric: 'Art Silk',
    price: 2299,
    oldPrice: 4899,
    stock: 0,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=6',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=6'
    ],
    rating: 4.6,
    reviewsCount: 35,
    badge: 'SOLD OUT',
    status: 'Out of Stock',
    description: 'Traditional Gujarati Bandhani tie and dye pattern on rich maroon silk fabric.',
    isFeatured: false,
    occasion: 'Festive'
  },
  {
    id: 'prod-6',
    name: 'Organza Floral Print Pastel Pink Saree',
    sku: 'MS-ORG-006',
    category: 'Organza Saree',
    fabric: 'Pure Organza',
    price: 2899,
    oldPrice: 5999,
    stock: 22,
    image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=7',
    images: [
      'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=7'
    ],
    rating: 4.9,
    reviewsCount: 51,
    badge: 'NEW',
    status: 'In Stock',
    description: 'Dreamy pastel pink pure organza saree adorned with delicate digital floral prints.',
    isFeatured: true,
    occasion: 'Day Events'
  }
];

export const initialOrders: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'MS-89241',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@example.com',
    customerPhone: '+91 98765 43210',
    address: '42 MG Road, Jubilee Hills',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500033',
    items: [
      {
        productId: 'prod-1',
        name: 'Majesty Rani And Cream Patola Ajrakh Real Mirror Modal Silk Saree',
        price: 1999,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=1'
      }
    ],
    subtotal: 1999,
    discount: 100,
    shipping: 0,
    total: 1899,
    paymentMethod: 'Prepaid',
    paymentStatus: 'Paid',
    orderStatus: 'Processing',
    createdAt: '2026-08-01T10:30:00Z',
    trackingNumber: 'TRK94820194IN'
  },
  {
    id: 'ord-102',
    orderNumber: 'MS-89240',
    customerName: 'Ananya Verma',
    customerEmail: 'ananya.v@example.com',
    customerPhone: '+91 98112 34567',
    address: '15 Park Street, Flat 4B',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700016',
    items: [
      {
        productId: 'prod-2',
        name: 'Eloquence Royal Blue Handloom Pure Silk Saree',
        price: 2699,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=3'
      }
    ],
    subtotal: 2699,
    discount: 0,
    shipping: 0,
    total: 2699,
    paymentMethod: 'COD',
    paymentStatus: 'Pending',
    orderStatus: 'Pending',
    createdAt: '2026-08-01T09:15:00Z'
  },
  {
    id: 'ord-103',
    orderNumber: 'MS-89239',
    customerName: 'Sunita Agarwal',
    customerEmail: 'sunita.agarwal@example.com',
    customerPhone: '+91 99001 12233',
    address: '88 Malabar Hill, Flat 12A',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400006',
    items: [
      {
        productId: 'prod-3',
        name: 'Kanjivaram Red & Gold Zari Weave Saree',
        price: 3499,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=4'
      }
    ],
    subtotal: 3499,
    discount: 349,
    shipping: 0,
    total: 3150,
    paymentMethod: 'Prepaid',
    paymentStatus: 'Paid',
    orderStatus: 'Shipped',
    createdAt: '2026-07-31T16:45:00Z',
    trackingNumber: 'DELHI882910IN'
  },
  {
    id: 'ord-104',
    orderNumber: 'MS-89238',
    customerName: 'Meenakshi Iyer',
    customerEmail: 'meenakshi@example.com',
    customerPhone: '+91 94440 98765',
    address: '104 Anna Salai, T. Nagar',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600017',
    items: [
      {
        productId: 'prod-6',
        name: 'Organza Floral Print Pastel Pink Saree',
        price: 2899,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=7'
      }
    ],
    subtotal: 2899,
    discount: 0,
    shipping: 0,
    total: 2899,
    paymentMethod: 'Prepaid',
    paymentStatus: 'Paid',
    orderStatus: 'Delivered',
    createdAt: '2026-07-30T11:20:00Z',
    trackingNumber: 'IND99201942IN'
  }
];

export const initialCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Patola Saree',
    slug: 'patola-saree',
    productCount: 24,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=20',
    isFeatured: true
  },
  {
    id: 'cat-2',
    name: 'Bandhani Saree',
    slug: 'bandhani-saree',
    productCount: 18,
    image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=21',
    isFeatured: true
  },
  {
    id: 'cat-3',
    name: 'Silk Saree',
    slug: 'silk-saree',
    productCount: 42,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=22',
    isFeatured: true
  },
  {
    id: 'cat-4',
    name: 'Ajrakh Saree',
    slug: 'ajrakh-saree',
    productCount: 15,
    image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=23',
    isFeatured: false
  },
  {
    id: 'cat-5',
    name: 'Organza Saree',
    slug: 'organza-saree',
    productCount: 29,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=24',
    isFeatured: true
  },
  {
    id: 'cat-6',
    name: 'Dupattas',
    slug: 'dupattas',
    productCount: 12,
    image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=25',
    isFeatured: false
  }
];

export const initialBanners: Banner[] = [
  {
    id: 'ban-1',
    title: 'Free Shipping On All Over India | COD Available',
    subtitle: 'Top Bar Announcement',
    image: '',
    offerText: 'FREE SHIPPING & COD',
    ctaText: 'TRACK ORDER',
    link: '/track-order',
    type: 'topbar',
    active: true
  },
  {
    id: 'ban-2',
    title: 'Monsoon OFFER IS LIVE',
    subtitle: 'UP TO 60% OFF on Festive Collections',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=100',
    offerText: '60% OFF',
    ctaText: 'SHOP MONSOON SALE',
    link: '/sale',
    type: 'monsoon',
    active: true
  },
  {
    id: 'ban-3',
    title: 'Maharanisaree Exclusive',
    subtitle: 'Luxurious Royal Silk & Patola Sarees',
    image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80',
    offerText: 'ROYAL HERITAGE',
    ctaText: 'EXPLORE EXCLUSIVE',
    link: '/shop',
    type: 'hero',
    active: true
  }
];

export const initialCoupons: Coupon[] = [
  {
    id: 'cpn-1',
    code: 'PREPAID10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 1500,
    expiryDate: '2026-12-31',
    usageLimit: 500,
    timesUsed: 142,
    active: true
  },
  {
    id: 'cpn-2',
    code: 'MAHARANI20',
    discountType: 'percentage',
    discountValue: 20,
    minOrderValue: 3000,
    expiryDate: '2026-09-30',
    usageLimit: 200,
    timesUsed: 88,
    active: true
  },
  {
    id: 'cpn-3',
    code: 'FESTIVE500',
    discountType: 'fixed',
    discountValue: 500,
    minOrderValue: 4000,
    expiryDate: '2026-11-15',
    usageLimit: 100,
    timesUsed: 31,
    active: true
  }
];

export const initialCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43210',
    city: 'Hyderabad',
    ordersCount: 3,
    totalSpent: 6497,
    registeredAt: '2026-01-15'
  },
  {
    id: 'cust-2',
    name: 'Ananya Verma',
    email: 'ananya.v@example.com',
    phone: '+91 98112 34567',
    city: 'Kolkata',
    ordersCount: 1,
    totalSpent: 2699,
    registeredAt: '2026-03-22'
  },
  {
    id: 'cust-3',
    name: 'Sunita Agarwal',
    email: 'sunita.agarwal@example.com',
    phone: '+91 99001 12233',
    city: 'Mumbai',
    ordersCount: 4,
    totalSpent: 12850,
    registeredAt: '2025-11-10'
  },
  {
    id: 'cust-4',
    name: 'Meenakshi Iyer',
    email: 'meenakshi@example.com',
    phone: '+91 94440 98765',
    city: 'Chennai',
    ordersCount: 2,
    totalSpent: 5798,
    registeredAt: '2026-02-04'
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    productName: 'Majesty Rani And Cream Patola Ajrakh Real Mirror Modal Silk Saree',
    customerName: 'Subhashree',
    rating: 5,
    text: 'This was worth it I loved the color and design of the saree And you cannot get a better saree with this prize',
    date: '2026-07-28',
    isVerified: true,
    status: 'Approved',
    adminReply: 'Thank you for your valuable feedback!'
  },
  {
    id: 'rev-2',
    productName: 'Eloquence Royal Blue Handloom Pure Silk Saree',
    customerName: 'Madhubala',
    rating: 5,
    text: 'Thank you Its beautiful Package was impressive Pretty saree look wise and quality wise are good I love this saree tq',
    date: '2026-07-25',
    isVerified: true,
    status: 'Approved',
    adminReply: 'Thank you for choosing Maharani Sarees!'
  },
  {
    id: 'rev-3',
    productName: 'Kanjivaram Red & Gold Zari Weave Saree',
    customerName: 'Sushama',
    rating: 5,
    text: 'material so heavy, saree full professional nice overall very superb saree',
    date: '2026-07-20',
    isVerified: true,
    status: 'Approved'
  },
  {
    id: 'rev-4',
    productName: 'Organza Floral Print Pastel Pink Saree',
    customerName: 'Ayesha',
    rating: 5,
    text: 'Very good quality, soft, nice color i just loved it, i ordered myself Good looking sari Very nice',
    date: '2026-07-18',
    isVerified: true,
    status: 'Approved'
  }
];

export const initialBlogs: Blog[] = [
  {
    id: 'blog-1',
    title: 'The Art of Ajrakh & Patola Handblock Printing',
    slug: 'art-of-ajrakh-and-patola',
    excerpt: 'Discover the rich history behind real mirror work, modal silk, and heritage Ajrakh dyes.',
    content: 'Ajrakh printing is an age-old handblock print art form practiced primarily in Kutch Gujarat. Combined with Modal silk and real mirror work, it creates royal attire suitable for Maharanis.',
    author: 'Maharani Editorial Team',
    date: '2026-07-15',
    category: 'Craft Heritage',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d615ef?auto=format&fit=crop&q=80&sig=50',
    published: true
  },
  {
    id: 'blog-2',
    title: 'How to Store & Maintain Pure Kanjivaram Silk Sarees',
    slug: 'maintain-pure-kanjivaram-silk-sarees',
    excerpt: 'Essential tips for preserving pure gold zari and raw silk weave sarees for generations.',
    content: 'Always wrap your pure silk sarees in soft cotton or muslin cloth. Avoid direct exposure to sunlight and change folds every few months to maintain the fabric strength.',
    author: 'Saree Care Expert',
    date: '2026-07-02',
    category: 'Care Guide',
    image: 'https://images.unsplash.com/photo-1583391733959-f18305f02ce8?auto=format&fit=crop&q=80&sig=51',
    published: true
  }
];

export const initialInquiries: Inquiry[] = [
  {
    id: 'inq-1',
    customerName: 'Kavita Joshi',
    email: 'kavita.j@example.com',
    phone: '+91 97123 88990',
    subject: 'Order Tracking Issue',
    message: 'Hello team, I placed order #MS-89239 yesterday. Can you please confirm when it will be dispatched?',
    date: '2026-08-01T08:20:00Z',
    status: 'Unread'
  },
  {
    id: 'inq-2',
    customerName: 'Shalini Roy',
    email: 'shalini.roy@example.com',
    phone: '+91 98300 11223',
    subject: 'Custom Blouse Stitching Query',
    message: 'Do you offer custom blouse tailoring with Patola sarees?',
    date: '2026-07-31T14:10:00Z',
    status: 'Resolved'
  }
];

export const initialSettings: StoreSettings = {
  storeName: 'Maharani Sarees',
  tagline: 'Royal Indian Handloom & Luxury Saree Couture',
  contactEmail: 'support@maharanisaree.com',
  supportPhone: '+91 98765 00000',
  address: '102 Royal Handloom Complex, Ring Road, Surat, Gujarat 395002',
  currency: 'Rs.',
  noticeText: 'Free Shipping On All Over India | COD Available',
  freeShippingThreshold: 0,
  codCharge: 0,
  prepaidDiscount: 10
};
