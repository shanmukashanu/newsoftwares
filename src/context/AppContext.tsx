import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  Product,
  HeroSlide,
  Notice,
  SocialLink,
  QRCodeConfig,
  DeliverySettings,
  CartItem,
} from '../types';
import { api } from '../lib/api';

export type PageType = 'home' | 'products' | 'services' | 'about' | 'contact' | 'cart' | 'track' | 'admin';

interface Toast {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'error';
}

export type ThemeMode = 'light' | 'dark';

interface AppContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  products: Product[];
  heroSlides: HeroSlide[];
  notices: Notice[];
  socialLinks: SocialLink[];
  qrCode: QRCodeConfig | null;
  deliverySettings: DeliverySettings;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartItemsCount: number;
  cartSubtotal: number;
  calculatedDeliveryFee: number;
  isFreeDeliveryEligible: boolean;
  cartGrandTotal: number;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  productFilterCategory: string;
  setProductFilterCategory: (cat: string) => void;
  productSearchTerm: string;
  setProductSearchTerm: (term: string) => void;
  trackSearchQuery: string;
  setTrackSearchQuery: (q: string) => void;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  isAdminAuthenticated: boolean;
  adminPin: string;
  adminEmail: string;
  loginAdmin: (pinOrEmail: string, password?: string) => Promise<boolean>;
  logoutAdmin: () => void;
  refreshProducts: () => Promise<void>;
  refreshNotices: () => Promise<void>;
  refreshHeroSlides: () => Promise<void>;
  refreshSocialLinks: () => Promise<void>;
  refreshQRCode: () => Promise<void>;
  refreshDeliverySettings: () => Promise<void>;
  isLoading: boolean;
  refreshData: () => Promise<void>;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const savedTheme = localStorage.getItem('app_theme') as ThemeMode | null;
      if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
      return 'light'; // Default to bright mode
    } catch {
      return 'light';
    }
  });

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem('app_theme', newTheme);
    } catch (e) {
      console.warn('Could not save theme preference', e);
    }
  };

  const toggleTheme = () => {
    const nextTheme: ThemeMode = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  };

  // Sync theme with <html> class for Tailwind dark selector and body
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [qrCode, setQrCode] = useState<QRCodeConfig | null>(null);
  const [deliverySettings, setDeliverySettings] = useState<DeliverySettings>({
    minFreeDeliveryAmount: 500,
    standardDeliveryCharge: 100,
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('sri_naveen_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productFilterCategory, setProductFilterCategory] = useState<string>('All');
  const [productSearchTerm, setProductSearchTerm] = useState<string>('');
  const [trackSearchQuery, setTrackSearchQuery] = useState<string>('');
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return sessionStorage.getItem('sri_naveen_admin') === 'true';
  });
  const [adminPin, setAdminPin] = useState<string>(() => {
    return sessionStorage.getItem('sri_naveen_admin_pin') || '66770000';
  });
  const [adminEmail, setAdminEmail] = useState<string>(() => {
    return sessionStorage.getItem('sri_naveen_admin_email') || 'shannu@admin.com';
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const loginAdmin = async (pinOrEmail: string, password?: string): Promise<boolean> => {
    try {
      let isAuth = false;
      let emailUsed = 'shannu@admin.com';
      let pinUsed = '66770000';

      if (password !== undefined) {
        // Email + Password login
        const res = await api.loginAdmin({ email: pinOrEmail, password });
        isAuth = Boolean(res.authorized);
        emailUsed = res.email || pinOrEmail;
        pinUsed = password;
      } else {
        // PIN login or Password
        if (pinOrEmail.includes('@')) {
          // If typed email with no password prompt
          const res = await api.loginAdmin({ email: pinOrEmail, password: pinOrEmail });
          isAuth = Boolean(res.authorized);
          emailUsed = pinOrEmail;
        } else {
          isAuth = await api.verifyAdminPin(pinOrEmail);
          pinUsed = pinOrEmail;
        }
      }

      if (isAuth) {
        setIsAdmin(true);
        setAdminPin(pinUsed);
        setAdminEmail(emailUsed);
        sessionStorage.setItem('sri_naveen_admin', 'true');
        sessionStorage.setItem('sri_naveen_admin_pin', pinUsed);
        sessionStorage.setItem('sri_naveen_admin_email', emailUsed);
        return true;
      }
      return false;
    } catch (err) {
      console.error('Admin login error:', err);
      return false;
    }
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('sri_naveen_admin');
    sessionStorage.removeItem('sri_naveen_admin_pin');
    sessionStorage.removeItem('sri_naveen_admin_email');
    showToast('Logged out of Admin Portal', 'info');
  };

  const refreshProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (e) {
      console.error('Failed to refresh products', e);
    }
  };

  const refreshNotices = async () => {
    try {
      const data = await api.getNotices();
      setNotices(data || []);
    } catch (e) {
      console.error('Failed to refresh notices', e);
    }
  };

  const refreshHeroSlides = async () => {
    try {
      const data = await api.getHeroSlides();
      setHeroSlides(data || []);
    } catch (e) {
      console.error('Failed to refresh hero slides', e);
    }
  };

  const refreshSocialLinks = async () => {
    try {
      const data = await api.getSocialLinks();
      setSocialLinks(data || []);
    } catch (e) {
      console.error('Failed to refresh social links', e);
    }
  };

  const refreshQRCode = async () => {
    try {
      const data = await api.getQRCode();
      setQrCode(data || null);
    } catch (e) {
      console.error('Failed to refresh QR code', e);
    }
  };

  const refreshDeliverySettings = async () => {
    try {
      const data = await api.getDeliverySettings();
      if (data) {
        setDeliverySettings(data);
      }
    } catch (e) {
      console.error('Failed to refresh delivery settings', e);
    }
  };

  // Save cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('sri_naveen_cart', JSON.stringify(cart));
    } catch (e) {
      console.warn('Could not persist cart locally', e);
    }
  }, [cart]);

  // Load initial data
  const refreshData = async () => {
    try {
      setIsLoading(true);
      const data = await api.getInitialData();
      setProducts(data.products || []);
      setHeroSlides(data.heroSlides || []);
      setNotices(data.notices || []);
      setSocialLinks(data.socialLinks || []);
      setQrCode(data.qrCode || null);
      if (data.deliverySettings) {
        setDeliverySettings(data.deliverySettings);
      }
    } catch (err) {
      console.error('Failed to load initial data:', err);
      showToast('Connecting to server...', 'info');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added "${product.name.slice(0, 30)}..." to cart!`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartItemsCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.sellingPrice * item.quantity, 0);
  }, [cart]);

  // Delivery charge calculation matching user's exact criteria:
  // - Admin sets global rule: if cart value >= minFreeDeliveryAmount (default 500), no delivery charge (0). If < minFreeDeliveryAmount, add standardDeliveryCharge (default 100).
  // - Per product:
  //   - If deliveryFeeApplicable is false: don't add delivery fee for that product.
  //   - If deliveryFeeApplicable is true:
  //     - If customDeliveryFee is provided (e.g. 150 for heavy printer): add that specific custom delivery fee!
  //     - If customDeliveryFee is null/empty: standard delivery charge applies according to cart threshold.
  const { calculatedDeliveryFee, isFreeDeliveryEligible } = useMemo(() => {
    if (cart.length === 0) {
      return { calculatedDeliveryFee: 0, isFreeDeliveryEligible: true };
    }

    let customFeesTotal = 0;
    let standardEligibleSubtotal = 0;
    let hasStandardApplicableItems = false;

    for (const item of cart) {
      const p = item.product;
      if (p.deliveryFeeApplicable === false) {
        // Excluded from delivery fee
        continue;
      }

      if (p.customDeliveryFee !== undefined && p.customDeliveryFee !== null && p.customDeliveryFee > 0) {
        // Particular custom delivery fee set for heavy/special item
        customFeesTotal += p.customDeliveryFee * item.quantity;
      } else {
        // Standard item subject to cart threshold
        hasStandardApplicableItems = true;
        standardEligibleSubtotal += p.sellingPrice * item.quantity;
      }
    }

    let standardFee = 0;
    const isFree = standardEligibleSubtotal >= deliverySettings.minFreeDeliveryAmount;

    if (hasStandardApplicableItems) {
      if (!isFree) {
        standardFee = deliverySettings.standardDeliveryCharge;
      }
    }

    const totalFee = customFeesTotal + standardFee;
    return {
      calculatedDeliveryFee: totalFee,
      isFreeDeliveryEligible: hasStandardApplicableItems ? isFree : true,
    };
  }, [cart, deliverySettings]);

  const cartGrandTotal = useMemo(() => {
    return cartSubtotal + calculatedDeliveryFee;
  }, [cartSubtotal, calculatedDeliveryFee]);

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        currentPage,
        setCurrentPage,
        products,
        heroSlides,
        notices,
        socialLinks,
        qrCode,
        deliverySettings,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartItemsCount,
        cartSubtotal,
        calculatedDeliveryFee,
        isFreeDeliveryEligible,
        cartGrandTotal,
        selectedProduct,
        setSelectedProduct,
        productFilterCategory,
        setProductFilterCategory,
        productSearchTerm,
        setProductSearchTerm,
        trackSearchQuery,
        setTrackSearchQuery,
        isAdmin,
        setIsAdmin: (val: boolean) => {
          setIsAdmin(val);
          sessionStorage.setItem('sri_naveen_admin', val ? 'true' : 'false');
        },
        isAdminAuthenticated: isAdmin,
        adminPin,
        adminEmail,
        loginAdmin,
        logoutAdmin,
        refreshProducts,
        refreshNotices,
        refreshHeroSlides,
        refreshSocialLinks,
        refreshQRCode,
        refreshDeliverySettings,
        isLoading,
        refreshData,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
