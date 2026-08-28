export type ProductCondition = 'New' | 'Second Hand' | 'Refurbished';

export interface Product {
  id: string;
  name: string;
  category: string;
  condition: ProductCondition;
  description: string;
  specifications?: string[];
  strikedPrice: number;
  sellingPrice: number;
  images: string[];
  deliveryFeeApplicable: boolean;
  customDeliveryFee?: number | null;
  inStock: boolean;
  rating?: number;
  reviewsCount?: number;
  badge?: string;
  createdAt: string;
}

export interface HeroSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  highlight: string;
  image: string;
  link: string;
  ctaText: string;
}

export interface Notice {
  id: string;
  text: string;
  active: boolean;
  type: 'info' | 'alert' | 'offer';
  createdAt: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  iconImage: string;
  link: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  serviceType?: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Closed';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus =
  | 'Pending'
  | 'Order Accepted'
  | 'Order Processed'
  | 'On the Way'
  | 'Delivered'
  | 'Rejected';

export interface OrderTimelineEvent {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  sellingPrice: number;
  strikedPrice?: number;
  quantity: number;
  image: string;
  condition?: ProductCondition;
  deliveryFeeApplicable: boolean;
  customDeliveryFee?: number | null;
}

export interface Order {
  id: string;
  customerName: string;
  phoneNumber: string;
  address: string;
  landmark?: string;
  pincode: string;
  items: OrderItem[];
  itemsTotal: number;
  deliveryFee: number;
  totalAmount: number;
  receiptImage: string;
  utrNumber?: string;
  status: OrderStatus;
  statusTimeline: OrderTimelineEvent[];
  adminNote?: string;
  createdAt: string;
}

export interface QRCodeConfig {
  id: string;
  qrImageUrl: string;
  upiId: string;
  payeeName: string;
  instructions: string;
  active: boolean;
}

export type QRCodeData = Partial<QRCodeConfig>;

export interface DeliverySettings {
  minFreeDeliveryAmount: number; // e.g. 500
  standardDeliveryCharge: number; // e.g. 100
}

export interface InitialData {
  products: Product[];
  heroSlides: HeroSlide[];
  notices: Notice[];
  socialLinks: SocialLink[];
  qrCode: QRCodeConfig | null;
  deliverySettings: DeliverySettings;
}
