import {
  InitialData,
  Product,
  HeroSlide,
  Notice,
  SocialLink,
  ContactMessage,
  Order,
  QRCodeConfig,
  DeliverySettings,
  OrderStatus,
} from '../types';

export const api = {
  async getInitialData(): Promise<InitialData> {
    const res = await fetch('/api/initial-data');
    if (!res.ok) throw new Error('Failed to load initial data');
    return res.json();
  },

  // Products
  async getProducts(): Promise<Product[]> {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error('Failed to load products');
    return res.json();
  },

  async addProduct(product: Partial<Product>, pin?: string): Promise<Product> {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error('Failed to add product');
    return res.json();
  },

  async updateProduct(id: string, product: Partial<Product>, pin?: string): Promise<Product> {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!res.ok) throw new Error('Failed to update product');
    return res.json();
  },

  async deleteProduct(id: string, pin?: string): Promise<void> {
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete product');
  },

  // Hero Slides
  async getHeroSlides(): Promise<HeroSlide[]> {
    const res = await fetch('/api/hero-slides');
    if (!res.ok) throw new Error('Failed to load hero slides');
    return res.json();
  },

  async addHeroSlide(slide: Partial<HeroSlide>, pin?: string): Promise<HeroSlide> {
    const res = await fetch('/api/hero-slides', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(slide),
    });
    if (!res.ok) throw new Error('Failed to add slide');
    return res.json();
  },

  async deleteHeroSlide(id: string, pin?: string): Promise<void> {
    const res = await fetch(`/api/hero-slides/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete slide');
  },

  // Notices
  async getNotices(): Promise<Notice[]> {
    const res = await fetch('/api/notices');
    if (!res.ok) throw new Error('Failed to load notices');
    return res.json();
  },

  async addNotice(notice: Partial<Notice>, pin?: string): Promise<Notice> {
    const res = await fetch('/api/notices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(notice),
    });
    if (!res.ok) throw new Error('Failed to add notice');
    return res.json();
  },

  async updateNotice(id: string, notice: Partial<Notice>, pin?: string): Promise<Notice> {
    const res = await fetch(`/api/notices/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(notice),
    });
    if (!res.ok) throw new Error('Failed to update notice');
    return res.json();
  },

  async deleteNotice(id: string, pin?: string): Promise<void> {
    const res = await fetch(`/api/notices/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete notice');
  },

  // Social Links
  async getSocialLinks(): Promise<SocialLink[]> {
    const res = await fetch('/api/social-links');
    if (!res.ok) throw new Error('Failed to load social links');
    return res.json();
  },

  async addSocialLink(link: Partial<SocialLink>, pin?: string): Promise<SocialLink> {
    const res = await fetch('/api/social-links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(link),
    });
    if (!res.ok) throw new Error('Failed to add social link');
    return res.json();
  },

  async deleteSocialLink(id: string, pin?: string): Promise<void> {
    const res = await fetch(`/api/social-links/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete social link');
  },

  // Contact Queries
  async getContacts(pin?: string): Promise<ContactMessage[]> {
    const res = await fetch('/api/contacts');
    if (!res.ok) throw new Error('Failed to get contact queries');
    return res.json();
  },

  async getContactMessages(pin?: string): Promise<ContactMessage[]> {
    return this.getContacts(pin);
  },

  async submitContact(data: { name: string; phone: string; email?: string; message: string; serviceType?: string }): Promise<ContactMessage> {
    const res = await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to submit contact query');
    return res.json();
  },

  async deleteContact(id: string, pin?: string): Promise<void> {
    const res = await fetch(`/api/contacts/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete query');
  },

  async deleteContactMessage(id: string, pin?: string): Promise<void> {
    return this.deleteContact(id, pin);
  },

  // Orders
  async getOrders(pin?: string): Promise<Order[]> {
    const res = await fetch('/api/orders');
    if (!res.ok) throw new Error('Failed to get orders');
    return res.json();
  },

  async trackOrders(query: string): Promise<Order[]> {
    const res = await fetch(`/api/orders/track?query=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Failed to track order');
    return res.json();
  },

  async placeOrder(orderData: any): Promise<Order> {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    if (!res.ok) throw new Error('Failed to place order');
    return res.json();
  },

  async updateOrderStatus(id: string, status: OrderStatus, pin?: string, note?: string): Promise<Order> {
    const res = await fetch(`/api/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, note }),
    });
    if (!res.ok) throw new Error('Failed to update order status');
    return res.json();
  },

  async deleteOrder(id: string, pin?: string): Promise<void> {
    const res = await fetch(`/api/orders/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete order');
  },

  // QR Code
  async getQRCode(): Promise<QRCodeConfig | null> {
    const res = await fetch('/api/qr-code');
    if (!res.ok) throw new Error('Failed to load QR code');
    return res.json();
  },

  async saveQRCode(qr: Partial<QRCodeConfig>, pin?: string): Promise<QRCodeConfig> {
    const res = await fetch('/api/qr-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(qr),
    });
    if (!res.ok) throw new Error('Failed to save QR code');
    return res.json();
  },

  async updateQRCode(qr: Partial<QRCodeConfig>, pin?: string): Promise<QRCodeConfig> {
    return this.saveQRCode(qr, pin);
  },

  async deleteQRCode(pin?: string): Promise<void> {
    const res = await fetch('/api/qr-code', { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete QR code');
  },

  // Delivery Settings
  async getDeliverySettings(): Promise<DeliverySettings> {
    const res = await fetch('/api/delivery-settings');
    if (!res.ok) throw new Error('Failed to load delivery settings');
    return res.json();
  },

  async saveDeliverySettings(settings: DeliverySettings, pin?: string): Promise<DeliverySettings> {
    const res = await fetch('/api/delivery-settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    if (!res.ok) throw new Error('Failed to save delivery settings');
    return res.json();
  },

  async updateDeliverySettings(settings: DeliverySettings, pin?: string): Promise<DeliverySettings> {
    return this.saveDeliverySettings(settings, pin);
  },

  // Upload image (base64/file)
  async uploadImage(base64OrUrl: string, name?: string): Promise<string> {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: base64OrUrl, name }),
    });
    if (!res.ok) throw new Error('Failed to upload image');
    const data = await res.json();
    return data.url;
  },

  // Admin Authentication (Email/Password or PIN)
  async loginAdmin(credentials: { email?: string; password?: string; pin?: string }): Promise<{ authorized: boolean; token?: string; email?: string }> {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || 'Invalid admin credentials');
    }
    return res.json();
  },

  async verifyAdminPin(pin: string): Promise<boolean> {
    const res = await fetch('/api/admin/verify-pin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data.authorized);
  },
};
