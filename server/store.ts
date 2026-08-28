import fs from 'fs';
import path from 'path';
import { MongoClient, Db } from 'mongodb';
import {
  Product,
  HeroSlide,
  Notice,
  SocialLink,
  ContactMessage,
  Order,
  QRCodeConfig,
  DeliverySettings,
  OrderStatus,
} from '../src/types.js';
import {
  initialProducts,
  initialHeroSlides,
  initialNotices,
  initialSocialLinks,
  initialQRCode,
  initialDeliverySettings,
} from './seedData.js';

interface StoreData {
  products: Product[];
  heroSlides: HeroSlide[];
  notices: Notice[];
  socialLinks: SocialLink[];
  contacts: ContactMessage[];
  orders: Order[];
  qrCode: QRCodeConfig | null;
  deliverySettings: DeliverySettings;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

let inMemoryData: StoreData = {
  products: [...initialProducts],
  heroSlides: [...initialHeroSlides],
  notices: [...initialNotices],
  socialLinks: [...initialSocialLinks],
  contacts: [],
  orders: [
    {
      id: 'ORD-984910',
      customerName: 'Ramesh Reddy',
      phoneNumber: '9849136933',
      address: 'Main Bazaar, Near Clock Tower, Hindupuram',
      pincode: '515201',
      landmark: 'Opposite State Bank',
      items: [
        {
          productId: 'prod-1',
          name: 'HP Pavilion 15 Thin & Light Laptop (Refurbished - Grade A+)',
          sellingPrice: 27999,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
          condition: 'Refurbished',
          deliveryFeeApplicable: true,
          customDeliveryFee: null,
        }
      ],
      itemsTotal: 27999,
      deliveryFee: 0,
      totalAmount: 27999,
      receiptImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80',
      utrNumber: 'UPI482910482910',
      status: 'Order Processed',
      statusTimeline: [
        { status: 'Pending', timestamp: new Date(Date.now() - 86400000).toISOString(), note: 'Order submitted with payment receipt' },
        { status: 'Order Accepted', timestamp: new Date(Date.now() - 43200000).toISOString(), note: 'Payment verified by Naveen Kumar' },
        { status: 'Order Processed', timestamp: new Date(Date.now() - 10800000).toISOString(), note: 'Laptop tested, packaged with warranty card' },
      ],
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    }
  ],
  qrCode: { ...initialQRCode },
  deliverySettings: { ...initialDeliverySettings },
};

let mongoDb: Db | null = null;
let isMongoConnecting = false;

// Initialize file persistence
function ensureDataFile() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(content);
      inMemoryData = {
        products: Array.isArray(parsed.products) ? parsed.products : initialProducts,
        heroSlides: Array.isArray(parsed.heroSlides) ? parsed.heroSlides : initialHeroSlides,
        notices: Array.isArray(parsed.notices) ? parsed.notices : initialNotices,
        socialLinks: Array.isArray(parsed.socialLinks) ? parsed.socialLinks : initialSocialLinks,
        contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : inMemoryData.orders,
        qrCode: parsed.qrCode !== undefined ? parsed.qrCode : initialQRCode,
        deliverySettings: parsed.deliverySettings || initialDeliverySettings,
      };
    } else {
      fs.writeFileSync(DATA_FILE, JSON.stringify(inMemoryData, null, 2), 'utf-8');
    }
  } catch (err) {
    console.warn('Failed to read data file, using default data store:', err);
  }
}

function saveToFile() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(inMemoryData, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving data store to file:', err);
  }
}

// MongoDB Connection
export async function initDatabase() {
  ensureDataFile();
  const rawUri = process.env.MONGODB_URI || 'mongodb+srv://shannu:66770000@shannu.pzlyitu.mongodb.net/?appName=shannu';
  if (rawUri && !mongoDb && !isMongoConnecting) {
    isMongoConnecting = true;

    // Build potential URI variations (with authSource=admin and database name)
    const uriCandidates = [
      rawUri,
      rawUri.includes('authSource') ? rawUri : rawUri.includes('?') ? `${rawUri}&authSource=admin` : `${rawUri}?authSource=admin`,
      rawUri.replace('@shannu.pzlyitu.mongodb.net/?', '@shannu.pzlyitu.mongodb.net/sri_naveen_electronics?authSource=admin&'),
    ];

    let connected = false;

    for (const uri of uriCandidates) {
      if (connected) break;
      try {
        const client = new MongoClient(uri, {
          serverSelectionTimeoutMS: 5000,
          connectTimeoutMS: 5000,
        });
        await client.connect();
        mongoDb = client.db('sri_naveen_electronics');
        connected = true;
        console.log('✅ Connected to MongoDB database (sri_naveen_electronics)');

        // Check if products collection exists in MongoDB
        const prodCount = await mongoDb.collection('products').countDocuments();
        if (prodCount === 0) {
          // Fresh database: Seed initial catalog once into MongoDB
          if (inMemoryData.products.length > 0) {
            await mongoDb.collection('products').insertMany(inMemoryData.products as any);
          }
          if (inMemoryData.heroSlides.length > 0) {
            await mongoDb.collection('hero_slides').insertMany(inMemoryData.heroSlides as any);
          }
          if (inMemoryData.notices.length > 0) {
            await mongoDb.collection('notices').insertMany(inMemoryData.notices as any);
          }
          if (inMemoryData.socialLinks.length > 0) {
            await mongoDb.collection('social_links').insertMany(inMemoryData.socialLinks as any);
          }
          if (inMemoryData.qrCode) {
            await mongoDb.collection('settings').updateOne(
              { key: 'qrCode' },
              { $set: { key: 'qrCode', data: inMemoryData.qrCode } },
              { upsert: true }
            );
          }
          if (inMemoryData.deliverySettings) {
            await mongoDb.collection('settings').updateOne(
              { key: 'deliverySettings' },
              { $set: { key: 'deliverySettings', data: inMemoryData.deliverySettings } },
              { upsert: true }
            );
          }
          console.log('🌱 Seeded initial catalog into fresh MongoDB database.');
        } else {
          // Database already contains live data: Fetch and sync all collections from MongoDB into inMemoryData
          const [mongoProducts, mongoSlides, mongoNotices, mongoSocials, mongoContacts, mongoOrders, qrSetting, deliverySetting] = await Promise.all([
            mongoDb.collection('products').find({}).toArray(),
            mongoDb.collection('hero_slides').find({}).toArray(),
            mongoDb.collection('notices').find({}).toArray(),
            mongoDb.collection('social_links').find({}).toArray(),
            mongoDb.collection('contacts').find({}).sort({ createdAt: -1 }).toArray(),
            mongoDb.collection('orders').find({}).sort({ createdAt: -1 }).toArray(),
            mongoDb.collection('settings').findOne({ key: 'qrCode' }) as Promise<any>,
            mongoDb.collection('settings').findOne({ key: 'deliverySettings' }) as Promise<any>,
          ]);

          inMemoryData = {
            products: mongoProducts.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() })),
            heroSlides: mongoSlides.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() })),
            notices: mongoNotices.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() })),
            socialLinks: mongoSocials.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() })),
            contacts: mongoContacts.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() })),
            orders: mongoOrders.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() })),
            qrCode: qrSetting?.data !== undefined ? qrSetting.data : inMemoryData.qrCode,
            deliverySettings: deliverySetting?.data || inMemoryData.deliverySettings,
          };
          saveToFile();
          console.log(`📦 Loaded & synced ${inMemoryData.products.length} products, ${inMemoryData.orders.length} orders from MongoDB.`);
        }
      } catch (err: any) {
        // Continue to next candidate or fallback cleanly
      }
    }

    if (!connected) {
      console.log('ℹ️ MongoDB credentials provided: Running on persistent data store while awaiting MongoDB Atlas IP/User verification.');
      mongoDb = null;
    }

    isMongoConnecting = false;
  }
}

// Database / Store API (Direct read/write without resets)
export const store = {
  async getInitialData() {
    const [products, heroSlides, notices, socialLinks, qrCode, deliverySettings] = await Promise.all([
      this.getProducts(),
      this.getHeroSlides(),
      this.getNotices(),
      this.getSocialLinks(),
      this.getQRCode(),
      this.getDeliverySettings(),
    ]);

    return {
      products,
      heroSlides,
      notices,
      socialLinks,
      qrCode,
      deliverySettings,
    };
  },

  // Products
  async getProducts(): Promise<Product[]> {
    if (mongoDb) {
      try {
        const items = await mongoDb.collection('products').find({}).toArray();
        return items.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() }));
      } catch (e) {
        console.warn('Mongo products read error, fallback to memory store', e);
      }
    }
    return inMemoryData.products;
  },

  async addProduct(product: Product): Promise<Product> {
    inMemoryData.products.unshift(product);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('products').insertOne({ ...product });
      } catch (e) {
        console.error('Mongo product insert error', e);
      }
    }
    return product;
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
    const idx = inMemoryData.products.findIndex((p) => p.id === id);
    if (idx !== -1) {
      inMemoryData.products[idx] = { ...inMemoryData.products[idx], ...updates };
      saveToFile();
    }
    if (mongoDb) {
      try {
        await mongoDb.collection('products').updateOne({ id }, { $set: updates });
      } catch (e) {
        console.error('Mongo product update error', e);
      }
    }
    return idx !== -1 ? inMemoryData.products[idx] : null;
  },

  async deleteProduct(id: string): Promise<boolean> {
    inMemoryData.products = inMemoryData.products.filter((p) => p.id !== id);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('products').deleteOne({ id });
      } catch (e) {
        console.error('Mongo product delete error', e);
      }
    }
    return true;
  },

  // Hero Slides
  async getHeroSlides(): Promise<HeroSlide[]> {
    if (mongoDb) {
      try {
        const items = await mongoDb.collection('hero_slides').find({}).toArray();
        return items.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() }));
      } catch (e) {
        console.warn('Mongo hero slide read error', e);
      }
    }
    return inMemoryData.heroSlides;
  },

  async addHeroSlide(slide: HeroSlide): Promise<HeroSlide> {
    inMemoryData.heroSlides.push(slide);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('hero_slides').insertOne({ ...slide });
      } catch (e) {
        console.error('Mongo hero slide insert error', e);
      }
    }
    return slide;
  },

  async deleteHeroSlide(id: string): Promise<boolean> {
    inMemoryData.heroSlides = inMemoryData.heroSlides.filter((s) => s.id !== id);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('hero_slides').deleteOne({ id });
      } catch (e) {
        console.error('Mongo hero slide delete error', e);
      }
    }
    return true;
  },

  // Notices
  async getNotices(): Promise<Notice[]> {
    if (mongoDb) {
      try {
        const items = await mongoDb.collection('notices').find({}).toArray();
        return items.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() }));
      } catch (e) {
        console.warn('Mongo notice read error', e);
      }
    }
    return inMemoryData.notices;
  },

  async addNotice(notice: Notice): Promise<Notice> {
    inMemoryData.notices.unshift(notice);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('notices').insertOne({ ...notice });
      } catch (e) {
        console.error('Mongo notice insert error', e);
      }
    }
    return notice;
  },

  async updateNotice(id: string, updates: Partial<Notice>): Promise<Notice | null> {
    const idx = inMemoryData.notices.findIndex((n) => n.id === id);
    if (idx !== -1) {
      inMemoryData.notices[idx] = { ...inMemoryData.notices[idx], ...updates };
      saveToFile();
    }
    if (mongoDb) {
      try {
        await mongoDb.collection('notices').updateOne({ id }, { $set: updates });
      } catch (e) {
        console.error('Mongo notice update error', e);
      }
    }
    return idx !== -1 ? inMemoryData.notices[idx] : null;
  },

  async deleteNotice(id: string): Promise<boolean> {
    inMemoryData.notices = inMemoryData.notices.filter((n) => n.id !== id);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('notices').deleteOne({ id });
      } catch (e) {
        console.error('Mongo notice delete error', e);
      }
    }
    return true;
  },

  // Social Links
  async getSocialLinks(): Promise<SocialLink[]> {
    if (mongoDb) {
      try {
        const items = await mongoDb.collection('social_links').find({}).toArray();
        return items.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() }));
      } catch (e) {
        console.warn('Mongo social links read error', e);
      }
    }
    return inMemoryData.socialLinks;
  },

  async addSocialLink(link: SocialLink): Promise<SocialLink> {
    inMemoryData.socialLinks.push(link);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('social_links').insertOne({ ...link });
      } catch (e) {
        console.error('Mongo social link insert error', e);
      }
    }
    return link;
  },

  async deleteSocialLink(id: string): Promise<boolean> {
    inMemoryData.socialLinks = inMemoryData.socialLinks.filter((s) => s.id !== id);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('social_links').deleteOne({ id });
      } catch (e) {
        console.error('Mongo social link delete error', e);
      }
    }
    return true;
  },

  // Contacts
  async getContacts(): Promise<ContactMessage[]> {
    if (mongoDb) {
      try {
        const items = await mongoDb.collection('contacts').find({}).sort({ createdAt: -1 }).toArray();
        return items.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() }));
      } catch (e) {
        console.warn('Mongo contacts read error', e);
      }
    }
    return inMemoryData.contacts;
  },

  async addContact(contact: ContactMessage): Promise<ContactMessage> {
    inMemoryData.contacts.unshift(contact);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('contacts').insertOne({ ...contact });
      } catch (e) {
        console.error('Mongo contact insert error', e);
      }
    }
    return contact;
  },

  async deleteContact(id: string): Promise<boolean> {
    inMemoryData.contacts = inMemoryData.contacts.filter((c) => c.id !== id);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('contacts').deleteOne({ id });
      } catch (e) {
        console.error('Mongo contact delete error', e);
      }
    }
    return true;
  },

  // Orders
  async getOrders(): Promise<Order[]> {
    if (mongoDb) {
      try {
        const items = await mongoDb.collection('orders').find({}).sort({ createdAt: -1 }).toArray();
        return items.map((doc: any) => ({ ...doc, id: doc.id || doc._id.toString() }));
      } catch (e) {
        console.warn('Mongo orders read error', e);
      }
    }
    return inMemoryData.orders;
  },

  async searchOrders(query: string): Promise<Order[]> {
    const cleanQuery = query.trim().toLowerCase();
    const cleanPhone = cleanQuery.replace(/\D/g, '');

    const allOrders = await this.getOrders();
    return allOrders.filter((order) => {
      const matchId = order.id.toLowerCase().includes(cleanQuery);
      const orderPhoneClean = order.phoneNumber.replace(/\D/g, '');
      const matchPhone = cleanPhone.length >= 4 && (orderPhoneClean.includes(cleanPhone) || cleanPhone.includes(orderPhoneClean));
      return matchId || matchPhone;
    });
  },

  async addOrder(order: Order): Promise<Order> {
    inMemoryData.orders.unshift(order);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('orders').insertOne({ ...order });
      } catch (e) {
        console.error('Mongo order insert error', e);
      }
    }
    return order;
  },

  async updateOrderStatus(id: string, status: OrderStatus, note?: string): Promise<Order | null> {
    const idx = inMemoryData.orders.findIndex((o) => o.id === id);
    if (idx !== -1) {
      const currentOrder = inMemoryData.orders[idx];
      const newTimeline = [
        ...(currentOrder.statusTimeline || []),
        { status, timestamp: new Date().toISOString(), note: note || `Status updated to ${status}` },
      ];
      inMemoryData.orders[idx] = {
        ...currentOrder,
        status,
        adminNote: note !== undefined ? note : currentOrder.adminNote,
        statusTimeline: newTimeline,
      };
      saveToFile();
      if (mongoDb) {
        try {
          await mongoDb.collection('orders').updateOne(
            { id },
            { $set: { status, adminNote: inMemoryData.orders[idx].adminNote, statusTimeline: newTimeline } }
          );
        } catch (e) {
          console.error('Mongo update order status error', e);
        }
      }
      return inMemoryData.orders[idx];
    }
    return null;
  },

  async deleteOrder(id: string): Promise<boolean> {
    inMemoryData.orders = inMemoryData.orders.filter((o) => o.id !== id);
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('orders').deleteOne({ id });
      } catch (e) {
        console.error('Mongo order delete error', e);
      }
    }
    return true;
  },

  // QR Code
  async getQRCode(): Promise<QRCodeConfig | null> {
    if (mongoDb) {
      try {
        const item: any = await mongoDb.collection('settings').findOne({ key: 'qrCode' });
        if (item && item.data !== undefined) return item.data;
      } catch (e) {
        console.warn('Mongo qr code read error', e);
      }
    }
    return inMemoryData.qrCode;
  },

  async saveQRCode(qr: QRCodeConfig): Promise<QRCodeConfig> {
    inMemoryData.qrCode = qr;
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('settings').updateOne({ key: 'qrCode' }, { $set: { key: 'qrCode', data: qr } }, { upsert: true });
      } catch (e) {
        console.error('Mongo qr code save error', e);
      }
    }
    return qr;
  },

  async deleteQRCode(): Promise<boolean> {
    inMemoryData.qrCode = null;
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('settings').deleteOne({ key: 'qrCode' });
      } catch (e) {
        console.error('Mongo qr code delete error', e);
      }
    }
    return true;
  },

  // Delivery Settings
  async getDeliverySettings(): Promise<DeliverySettings> {
    if (mongoDb) {
      try {
        const item: any = await mongoDb.collection('settings').findOne({ key: 'deliverySettings' });
        if (item && item.data) return item.data;
      } catch (e) {
        console.warn('Mongo delivery settings read error', e);
      }
    }
    return inMemoryData.deliverySettings;
  },

  async saveDeliverySettings(settings: DeliverySettings): Promise<DeliverySettings> {
    inMemoryData.deliverySettings = settings;
    saveToFile();
    if (mongoDb) {
      try {
        await mongoDb.collection('settings').updateOne({ key: 'deliverySettings' }, { $set: { key: 'deliverySettings', data: settings } }, { upsert: true });
      } catch (e) {
        console.error('Mongo delivery settings save error', e);
      }
    }
    return settings;
  },
};
