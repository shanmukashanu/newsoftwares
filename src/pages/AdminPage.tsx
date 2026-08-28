import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  KeyRound,
  Lock,
  LogOut,
  Package,
  ShoppingBag,
  Bell,
  Sliders,
  QrCode,
  Truck,
  Share2,
  Mail,
  CheckCircle2,
  XCircle,
  Clock,
  Plus,
  Trash2,
  Edit2,
  Upload,
  RefreshCw,
  ExternalLink,
  Eye,
  DollarSign,
  AlertTriangle,
  Layers,
  Database,
  Smartphone,
  Loader2,
  Image as ImageIcon,
  Link as LinkIcon,
  Camera,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../lib/api';
import {
  Product,
  Order,
  OrderStatus,
  Notice,
  HeroSlide,
  SocialLink,
  ContactMessage,
  QRCodeData,
  DeliverySettings,
  ProductCondition,
} from '../types';

export const AdminPage: React.FC = () => {
  const {
    isAdminAuthenticated,
    adminPin,
    loginAdmin,
    logoutAdmin,
    products,
    refreshProducts,
    notices,
    refreshNotices,
    heroSlides,
    refreshHeroSlides,
    socialLinks,
    refreshSocialLinks,
    qrCode,
    refreshQRCode,
    deliverySettings,
    refreshDeliverySettings,
    showToast,
  } = useApp();

  // Admin Login Form State (Default server account: shannu@admin.com / 66770000)
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isVerifyingPin, setIsVerifyingPin] = useState(false);
  const [isUploadingQR, setIsUploadingQR] = useState(false);
  const qrFileInputRef = useRef<HTMLInputElement>(null);

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<
    'orders' | 'products' | 'notices' | 'hero' | 'qrcode' | 'delivery' | 'social' | 'messages'
  >('orders');

  // Orders State
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [selectedReceiptUrl, setSelectedReceiptUrl] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  // Contact Messages State
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [isDeletingMsgId, setIsDeletingMsgId] = useState<string | null>(null);

  // Product Form Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [isSavingProduct, setIsSavingProduct] = useState(false);
  const [uploadingProductImgIdx, setUploadingProductImgIdx] = useState<number | null>(null);
  const [isDeletingProductId, setIsDeletingProductId] = useState<string | null>(null);
  const [isAddingCustomCategory, setIsAddingCustomCategory] = useState(false);
  const [customCategoryInput, setCustomCategoryInput] = useState('');

  // Dynamically compute list of all existing and default categories for admin dropdown
  const availableCategories = useMemo(() => {
    const defaultList = [
      'Laptops Seconds/Refurbished',
      'Laptops New',
      'Solar & CCTV Cameras',
      'Printers & Cartridges',
      'Storage & Hardware',
      'Computer & Laptop Accessories',
      'Software & OS',
    ];
    const categorySet = new Set(defaultList);
    products.forEach((p) => {
      if (p.category && p.category.trim()) {
        categorySet.add(p.category.trim());
      }
    });
    return Array.from(categorySet);
  }, [products]);

  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Laptops Seconds/Refurbished',
    condition: 'Refurbished' as ProductCondition,
    description: '',
    specifications: '',
    strikedPrice: 0,
    sellingPrice: 0,
    images: [''],
    inStock: true,
    deliveryFeeApplicable: true,
    customDeliveryFee: undefined as number | undefined,
  });

  // Notice Form State
  const [isNoticeModalOpen, setIsNoticeModalOpen] = useState(false);
  const [isSavingNotice, setIsSavingNotice] = useState(false);
  const [isDeletingNoticeId, setIsDeletingNoticeId] = useState<string | null>(null);
  const [noticeForm, setNoticeForm] = useState({
    text: '',
    type: 'info' as 'info' | 'discount' | 'alert' | 'update',
    link: '',
    active: true,
  });

  // Hero Slide Form State
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false);
  const [isSavingHero, setIsSavingHero] = useState(false);
  const [isUploadingHeroImage, setIsUploadingHeroImage] = useState(false);
  const [isDeletingHeroId, setIsDeletingHeroId] = useState<string | null>(null);
  const [heroForm, setHeroForm] = useState({
    tag: 'CERTIFIED REFURBISHED',
    title: 'Top Brand Laptops with Warranty',
    subtitle: 'Tested on chip-level analyzers. 100% verified motherboard & battery health.',
    highlight: 'Up to 60% OFF',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
    ctaText: 'Explore Laptops',
    ctaLink: 'products',
  });

  // Social Link Form State
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);
  const [isSavingSocial, setIsSavingSocial] = useState(false);
  const [isUploadingSocialIcon, setIsUploadingSocialIcon] = useState(false);
  const [isDeletingSocialId, setIsDeletingSocialId] = useState<string | null>(null);
  const [socialForm, setSocialForm] = useState({
    platform: 'WhatsApp',
    iconImage: 'https://cdn-icons-png.flaticon.com/512/3670/3670051.png',
    link: 'https://wa.me/919849136933',
  });

  // QR Code Form State
  const [isSavingQR, setIsSavingQR] = useState(false);
  const [qrForm, setQrForm] = useState<QRCodeData>({
    qrImageUrl: qrCode?.qrImageUrl || '',
    upiId: qrCode?.upiId || '9849136933@upi',
    payeeName: qrCode?.payeeName || 'Naveen Kumar',
    instructions: qrCode?.instructions || '',
  });

  // Delivery Settings Form State
  const [isSavingDelivery, setIsSavingDelivery] = useState(false);
  const [deliveryForm, setDeliveryForm] = useState<DeliverySettings>({
    minFreeDeliveryAmount: deliverySettings?.minFreeDeliveryAmount || 500,
    standardDeliveryCharge: deliverySettings?.standardDeliveryCharge || 100,
  });

  // Sync state when props change
  useEffect(() => {
    if (qrCode) setQrForm(qrCode);
  }, [qrCode]);

  useEffect(() => {
    if (deliverySettings) setDeliveryForm(deliverySettings);
  }, [deliverySettings]);

  // Load Orders & Messages when authenticated
  const loadOrders = async () => {
    try {
      setLoadingOrders(true);
      const data = await api.getOrders(adminPin);
      setOrders(data);
    } catch (err: any) {
      showToast(err.message || 'Failed to load orders', 'error');
    } finally {
      setLoadingOrders(false);
    }
  };

  const loadMessages = async () => {
    try {
      setLoadingMessages(true);
      const data = await api.getContactMessages(adminPin);
      setContactMessages(data);
    } catch (err: any) {
      showToast(err.message || 'Failed to load messages', 'error');
    } finally {
      setLoadingMessages(false);
    }
  };

  useEffect(() => {
    if (isAdminAuthenticated) {
      loadOrders();
      loadMessages();
    }
  }, [isAdminAuthenticated, adminPin]);

  // ---------------- ADMIN LOGIN HANDLER ----------------
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) {
      showToast('Please enter your Admin Password / Security PIN', 'error');
      return;
    }

    try {
      setIsVerifyingPin(true);
      const success = await loginAdmin(emailInput.trim(), passwordInput.trim());
      if (success) {
        showToast('Admin access granted! Welcome Administrator.', 'success');
      } else {
        showToast('Invalid Admin Email or Password/PIN.', 'error');
      }
    } catch (err: any) {
      showToast(err.message || 'Login failed', 'error');
    } finally {
      setIsVerifyingPin(false);
    }
  };

  // ---------------- ORDER MANAGEMENT HANDLERS ----------------
  const handleUpdateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    try {
      setUpdatingOrderId(orderId);
      await api.updateOrderStatus(orderId, newStatus, adminPin);
      showToast(`Order status updated to "${newStatus}"`, 'success');
      loadOrders();
    } catch (err: any) {
      showToast(err.message || 'Failed to update order status', 'error');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleApproveOrder = async (orderId: string) => {
    try {
      setUpdatingOrderId(orderId);
      await api.updateOrderStatus(orderId, 'Order Accepted', adminPin, 'Payment verified & order accepted for processing.');
      showToast('Order approved successfully!', 'success');
      loadOrders();
    } catch (err: any) {
      showToast(err.message || 'Failed to approve order', 'error');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleRejectOrder = async (orderId: string) => {
    const reason = window.prompt('Enter reason for rejecting order (e.g. Invalid payment screenshot, UTR not received):');
    if (reason === null) return;

    try {
      setUpdatingOrderId(orderId);
      await api.updateOrderStatus(orderId, 'Rejected', adminPin, reason || 'Payment could not be verified.');
      showToast('Order rejected', 'info');
      loadOrders();
    } catch (err: any) {
      showToast(err.message || 'Failed to reject order', 'error');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // ---------------- PRODUCT CRUD HANDLERS ----------------
  const handleOpenAddProduct = () => {
    setEditingProductId(null);
    setIsAddingCustomCategory(false);
    setCustomCategoryInput('');
    setProductForm({
      name: '',
      category: 'Laptops Seconds/Refurbished',
      condition: 'Refurbished',
      description: '',
      specifications: '',
      strikedPrice: 0,
      sellingPrice: 0,
      images: [''],
      inStock: true,
      deliveryFeeApplicable: true,
      customDeliveryFee: undefined,
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setIsAddingCustomCategory(false);
    setCustomCategoryInput('');
    setProductForm({
      name: prod.name,
      category: prod.category,
      condition: prod.condition,
      description: prod.description,
      specifications: prod.specifications?.join('\n') || '',
      strikedPrice: prod.strikedPrice,
      sellingPrice: prod.sellingPrice,
      images: prod.images && prod.images.length > 0 ? prod.images : [''],
      inStock: prod.inStock,
      deliveryFeeApplicable: prod.deliveryFeeApplicable !== false,
      customDeliveryFee: prod.customDeliveryFee,
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name.trim() || productForm.sellingPrice <= 0) {
      showToast('Please enter product name and selling price', 'error');
      return;
    }

    try {
      setIsSavingProduct(true);
      const cleanImages = productForm.images.filter((img) => img.trim() !== '');
      const specsArray = productForm.specifications
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        name: productForm.name.trim(),
        category: productForm.category,
        condition: productForm.condition,
        description: productForm.description.trim(),
        specifications: specsArray,
        strikedPrice: Number(productForm.strikedPrice),
        sellingPrice: Number(productForm.sellingPrice),
        images: cleanImages.length > 0 ? cleanImages : ['https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80'],
        inStock: productForm.inStock,
        deliveryFeeApplicable: productForm.deliveryFeeApplicable,
        customDeliveryFee: productForm.deliveryFeeApplicable && productForm.customDeliveryFee ? Number(productForm.customDeliveryFee) : undefined,
      };

      if (editingProductId) {
        await api.updateProduct(editingProductId, payload, adminPin);
        showToast('Product updated successfully!', 'success');
      } else {
        await api.addProduct(payload, adminPin);
        showToast('New product added to catalog!', 'success');
      }

      setIsProductModalOpen(false);
      refreshProducts();
    } catch (err: any) {
      showToast(err.message || 'Failed to save product', 'error');
    } finally {
      setIsSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (productId: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      setIsDeletingProductId(productId);
      await api.deleteProduct(productId, adminPin);
      showToast('Product deleted from inventory', 'info');
      refreshProducts();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete product', 'error');
    } finally {
      setIsDeletingProductId(null);
    }
  };

  // Image Upload helper for Product Form (Individual slot)
  const handleProductImageUpload = (index: number, file: File) => {
    setUploadingProductImgIdx(index);
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const base64 = event.target?.result as string;
        const uploadedUrl = await api.uploadImage(base64, `prod-${Date.now()}`);
        const newImages = [...productForm.images];
        newImages[index] = uploadedUrl;
        setProductForm({ ...productForm, images: newImages });
        showToast('Product image uploaded!', 'success');
      } catch (err: any) {
        showToast(err.message || 'Failed to upload image', 'error');
      } finally {
        setUploadingProductImgIdx(null);
      }
    };
    reader.onerror = () => {
      setUploadingProductImgIdx(null);
      showToast('Failed to read image file', 'error');
    };
    reader.readAsDataURL(file);
  };

  // Direct Multiple / Batch Image Upload helper
  const handleMultipleProductImagesUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const fileArray = Array.from(files);
    setUploadingProductImgIdx(9999);
    showToast(`Uploading ${fileArray.length} image(s)...`, 'info');

    try {
      const uploadedUrls: string[] = [];
      for (const file of fileArray) {
        const base64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        const url = await api.uploadImage(base64, `prod-${Date.now()}`);
        uploadedUrls.push(url);
      }

      setProductForm((prev) => {
        const existing = prev.images.filter((img) => img.trim() !== '');
        return {
          ...prev,
          images: [...existing, ...uploadedUrls],
        };
      });
      showToast(`Successfully uploaded ${uploadedUrls.length} image(s)!`, 'success');
    } catch (err: any) {
      showToast(err.message || 'Error uploading product images', 'error');
    } finally {
      setUploadingProductImgIdx(null);
    }
  };

  // ---------------- NOTICES CRUD ----------------
  const handleSaveNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeForm.text.trim()) {
      showToast('Please enter notice text', 'error');
      return;
    }
    try {
      setIsSavingNotice(true);
      await api.addNotice(noticeForm, adminPin);
      showToast('Notice added to top banner!', 'success');
      setIsNoticeModalOpen(false);
      setNoticeForm({ text: '', type: 'info', link: '', active: true });
      refreshNotices();
    } catch (err: any) {
      showToast(err.message || 'Failed to add notice', 'error');
    } finally {
      setIsSavingNotice(false);
    }
  };

  const handleDeleteNotice = async (noticeId: string) => {
    try {
      setIsDeletingNoticeId(noticeId);
      await api.deleteNotice(noticeId, adminPin);
      showToast('Notice removed', 'info');
      refreshNotices();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete notice', 'error');
    } finally {
      setIsDeletingNoticeId(null);
    }
  };

  // ---------------- HERO SLIDES CRUD ----------------
  const handleHeroImageUpload = (file: File) => {
    if (!file) return;
    setIsUploadingHeroImage(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const base64 = event.target?.result as string;
        const uploadedUrl = await api.uploadImage(base64, `hero-${Date.now()}`);
        setHeroForm((prev) => ({ ...prev, imageUrl: uploadedUrl }));
        showToast('Hero slide image uploaded successfully!', 'success');
      } catch (err: any) {
        showToast(err.message || 'Failed to upload hero image', 'error');
      } finally {
        setIsUploadingHeroImage(false);
      }
    };
    reader.onerror = () => {
      setIsUploadingHeroImage(false);
      showToast('Failed to read image file', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveHeroSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroForm.title.trim() || !heroForm.imageUrl.trim()) {
      showToast('Please provide hero title and image URL', 'error');
      return;
    }
    try {
      setIsSavingHero(true);
      await api.addHeroSlide(heroForm, adminPin);
      showToast('Hero slide added!', 'success');
      setIsHeroModalOpen(false);
      refreshHeroSlides();
    } catch (err: any) {
      showToast(err.message || 'Failed to add hero slide', 'error');
    } finally {
      setIsSavingHero(false);
    }
  };

  const handleDeleteHeroSlide = async (slideId: string) => {
    try {
      setIsDeletingHeroId(slideId);
      await api.deleteHeroSlide(slideId, adminPin);
      showToast('Hero slide removed', 'info');
      refreshHeroSlides();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete slide', 'error');
    } finally {
      setIsDeletingHeroId(null);
    }
  };

  // ---------------- SOCIAL LINKS CRUD ----------------
  const handleSocialIconUpload = (file: File) => {
    if (!file) return;
    setIsUploadingSocialIcon(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const base64 = event.target?.result as string;
        const uploadedUrl = await api.uploadImage(base64, `social-${Date.now()}`);
        setSocialForm((prev) => ({ ...prev, iconImage: uploadedUrl }));
        showToast('Social icon uploaded!', 'success');
      } catch (err: any) {
        showToast(err.message || 'Failed to upload social icon', 'error');
      } finally {
        setIsUploadingSocialIcon(false);
      }
    };
    reader.onerror = () => {
      setIsUploadingSocialIcon(false);
      showToast('Failed to read icon file', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSocialLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!socialForm.platform.trim() || !socialForm.iconImage.trim() || !socialForm.link.trim()) {
      showToast('Please fill all fields', 'error');
      return;
    }
    try {
      setIsSavingSocial(true);
      await api.addSocialLink(socialForm, adminPin);
      showToast('Social link icon added!', 'success');
      setIsSocialModalOpen(false);
      refreshSocialLinks();
    } catch (err: any) {
      showToast(err.message || 'Failed to add social link', 'error');
    } finally {
      setIsSavingSocial(false);
    }
  };

  const handleDeleteSocialLink = async (id: string) => {
    try {
      setIsDeletingSocialId(id);
      await api.deleteSocialLink(id, adminPin);
      showToast('Social link removed', 'info');
      refreshSocialLinks();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete social link', 'error');
    } finally {
      setIsDeletingSocialId(null);
    }
  };

  // ---------------- QR CODE & DELIVERY SETTINGS SAVE ----------------
  const handleQRImageUpload = (file: File) => {
    if (!file) return;
    setIsUploadingQR(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const base64 = event.target?.result as string;
        const uploadedUrl = await api.uploadImage(base64, `qr-${Date.now()}`);
        setQrForm((prev) => ({ ...prev, qrImageUrl: uploadedUrl }));
        showToast('QR code image uploaded successfully!', 'success');
      } catch (err: any) {
        showToast(err.message || 'Failed to upload QR code image', 'error');
      } finally {
        setIsUploadingQR(false);
      }
    };
    reader.onerror = () => {
      setIsUploadingQR(false);
      showToast('Error reading file', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveQRCode = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSavingQR(true);
      await api.updateQRCode(qrForm, adminPin);
      showToast('Payment QR Code settings updated!', 'success');
      refreshQRCode();
    } catch (err: any) {
      showToast(err.message || 'Failed to update QR Code', 'error');
    } finally {
      setIsSavingQR(false);
    }
  };

  const handleSaveDeliverySettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSavingDelivery(true);
      await api.updateDeliverySettings(deliveryForm, adminPin);
      showToast('Delivery charge rules updated!', 'success');
      refreshDeliverySettings();
    } catch (err: any) {
      showToast(err.message || 'Failed to update delivery settings', 'error');
    } finally {
      setIsSavingDelivery(false);
    }
  };

  const handleDeleteMessage = async (msgId: string) => {
    try {
      setIsDeletingMsgId(msgId);
      await api.deleteContactMessage(msgId, adminPin);
      showToast('Contact message deleted', 'info');
      loadMessages();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete message', 'error');
    } finally {
      setIsDeletingMsgId(null);
    }
  };

  // =========================================================================
  // VIEW: ADMIN LOGIN SCREEN
  // =========================================================================
  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-[80vh] bg-slate-50 text-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm space-y-6 animate-in zoom-in-95">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto border border-blue-200 shadow-xs">
              <Lock className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Naveen Admin</h1>
            <p className="text-xs text-slate-500">
              Authorized access for Sri Naveen Electronics Store Administrator
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4" id="admin-login-form">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="admin-email-input"
                  required
                  placeholder="Enter Username"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  autoFocus
                />
                <Mail className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="admin-password-input"
                  required
                  placeholder="Enter Password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 text-base px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 tracking-wider font-mono"
                />
                <KeyRound className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              id="admin-login-submit-btn"
              disabled={isVerifyingPin}
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-all duration-200 mt-2"
            >
              {isVerifyingPin ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Authenticating Admin...</span>
                </>
              ) : (
                <span>Unlock Admin Panel</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW: AUTHENTICATED ADMIN DASHBOARD
  // =========================================================================
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-3 sm:px-6 lg:px-8 w-full max-w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-8 w-full">
        
        {/* Admin Header Bar */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-black text-slate-900">Admin Management Dashboard</h1>
            </div>
            <p className="text-xs text-slate-500">
              Welcome back, <strong>Naveen Kumar</strong> • Sri Naveen Electronics & Services
            </p>
          </div>

          {/* Quick stats & Logout */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <span className="text-slate-500">Orders: </span>
              <strong className="text-blue-700 font-mono">{orders.length}</strong>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <span className="text-slate-500">Products: </span>
              <strong className="text-emerald-700 font-mono">{products.length}</strong>
            </div>

            <button
              onClick={logoutAdmin}
              className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-600" /> Logout
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200 text-xs font-semibold">
          {[
            { id: 'orders', label: 'Orders & Payments', icon: ShoppingBag, count: orders.length },
            { id: 'products', label: 'Products Inventory', icon: Package, count: products.length },
            { id: 'notices', label: 'Top Notices', icon: Bell, count: notices.length },
            { id: 'hero', label: 'Hero Slides', icon: Sliders, count: heroSlides.length },
            { id: 'qrcode', label: 'QR Code & UPI', icon: QrCode },
            { id: 'delivery', label: 'Delivery Rules', icon: Truck },
            { id: 'social', label: 'Social Media Icons', icon: Share2, count: socialLinks.length },
            { id: 'messages', label: 'Contact Messages', icon: Mail, count: contactMessages.length },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`admin-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl flex items-center gap-2 shrink-0 transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white font-bold shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                      isActive ? 'bg-white text-blue-700' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: ORDERS & PAYMENTS MANAGEMENT */}
        {/* ========================================================================= */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Customer Orders & Payment Verification</h2>
                <p className="text-xs text-slate-500">
                  Inspect user uploaded receipt screenshots, approve or reject orders, and select status for live customer tracking.
                </p>
              </div>
              <button
                onClick={loadOrders}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-blue-700 text-xs border border-slate-200 flex items-center gap-1.5 shadow-xs"
              >
                <RefreshCw className="w-3.5 h-3.5 text-blue-600" /> Refresh Orders
              </button>
            </div>

            {loadingOrders ? (
              <div className="p-12 text-center text-slate-500 bg-white rounded-3xl border border-slate-200 shadow-sm">
                Loading orders...
              </div>
            ) : orders.length === 0 ? (
              <div className="p-12 text-center text-slate-500 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <ShoppingBag className="w-12 h-12 text-slate-400 mx-auto" />
                <h3 className="font-bold text-slate-900">No customer orders yet</h3>
                <p className="text-xs text-slate-500">When users checkout, their orders and receipt screenshots will appear here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className={`p-6 rounded-3xl border transition-all shadow-sm ${
                      ord.status === 'Rejected'
                        ? 'bg-rose-50 border-rose-200'
                        : ord.status === 'Delivered'
                        ? 'bg-white border-emerald-300'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    {/* Order Header */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-lg font-black text-blue-700">{ord.id}</span>
                          <span
                            className={`text-xs px-3 py-1 rounded-full font-bold uppercase ${
                              ord.status === 'Rejected'
                                ? 'bg-rose-100 text-rose-800 border border-rose-300'
                                : ord.status === 'Delivered'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                : ord.status === 'Pending'
                                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                : 'bg-blue-100 text-blue-800 border border-blue-300'
                            }`}
                          >
                            {ord.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          Placed: {new Date(ord.createdAt).toLocaleString()} • {ord.items?.length || 0} items
                        </p>
                      </div>

                      {/* Action Controls: Approve, Reject, Status Dropdown */}
                      <div className="flex items-center gap-3 flex-wrap">
                        {/* Status Dropdown Selector */}
                        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-300">
                          <span className="text-[11px] text-slate-500">Set Status:</span>
                          <select
                            value={ord.status}
                            onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value as OrderStatus)}
                            className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Order Accepted">Order Accepted</option>
                            <option value="Order Processed">Order Processed</option>
                            <option value="On the Way">On the Way</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Rejected" className="text-rose-600 font-bold">Rejected</option>
                          </select>
                        </div>

                        {/* Approve Button */}
                        <button
                          onClick={() => handleApproveOrder(ord.id)}
                          disabled={updatingOrderId === ord.id}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 disabled:opacity-50"
                        >
                          {updatingOrderId === ord.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                          )}
                          <span>Approve</span>
                        </button>

                        {/* Reject Button */}
                        <button
                          onClick={() => handleRejectOrder(ord.id)}
                          disabled={updatingOrderId === ord.id}
                          className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 disabled:opacity-50"
                        >
                          {updatingOrderId === ord.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-white" />
                          )}
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>

                    {/* Order Details Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 text-xs">
                      
                      {/* Products List (5 cols) */}
                      <div className="lg:col-span-5 space-y-2">
                        <span className="font-bold text-slate-500 uppercase tracking-wider block text-[11px]">
                          Purchased Products:
                        </span>
                        <div className="space-y-1.5">
                          {ord.items?.map((item, idx) => (
                            <div key={idx} className="p-2 rounded-xl bg-slate-50 border border-slate-200 flex justify-between">
                              <span className="text-slate-800 font-medium line-clamp-1">{item.name} (x{item.quantity})</span>
                              <span className="text-blue-700 font-bold">₹{item.sellingPrice * item.quantity}</span>
                            </div>
                          ))}
                        </div>
                        <div className="p-2 rounded-xl bg-slate-50 flex justify-between text-slate-600">
                          <span>Delivery Fee: ₹{ord.deliveryFee}</span>
                          <span className="font-bold text-slate-900">Grand Total: <strong className="text-blue-700">₹{ord.totalAmount}</strong></span>
                        </div>
                      </div>

                      {/* Customer Address (4 cols) */}
                      <div className="lg:col-span-4 p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                        <span className="font-bold text-slate-500 uppercase tracking-wider block text-[11px]">
                          Customer & Delivery Address:
                        </span>
                        <p className="font-bold text-slate-900">{ord.customerName}</p>
                        <p className="text-slate-700">{ord.address}</p>
                        {ord.landmark && <p className="text-slate-500">Landmark: {ord.landmark}</p>}
                        <p className="text-slate-500">Pincode: {ord.pincode}</p>
                        <p className="text-emerald-700 font-bold">
                          Phone: <a href={`tel:${ord.phoneNumber}`} className="hover:underline">{ord.phoneNumber}</a>
                        </p>
                      </div>

                      {/* Uploaded Receipt Preview (3 cols) */}
                      <div className="lg:col-span-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-center">
                        <span className="font-bold text-slate-500 uppercase tracking-wider block text-[11px]">
                          Payment Receipt:
                        </span>
                        {ord.receiptImage ? (
                          <div className="space-y-1.5">
                            <img
                              src={ord.receiptImage}
                              alt="Receipt"
                              onClick={() => setSelectedReceiptUrl(ord.receiptImage)}
                              className="w-full h-24 object-cover rounded-xl border border-slate-300 cursor-pointer hover:opacity-90 bg-white"
                            />
                            <button
                              onClick={() => setSelectedReceiptUrl(ord.receiptImage)}
                              className="text-[11px] text-blue-600 hover:underline font-semibold"
                            >
                              Click to Enlarge Receipt
                            </button>
                            {ord.utrNumber && (
                              <p className="text-[10px] text-slate-500 font-mono">UTR: {ord.utrNumber}</p>
                            )}
                          </div>
                        ) : (
                          <p className="text-slate-400 py-4">No receipt uploaded</p>
                        )}
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: PRODUCTS INVENTORY & CRUD */}
        {/* ========================================================================= */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Product Inventory & Pricing</h2>
                <p className="text-xs text-slate-500">
                  Add new laptops, cameras, printers, spares, and manage custom delivery fees.
                </p>
              </div>

              <button
                id="admin-add-product-btn"
                onClick={handleOpenAddProduct}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm flex items-center gap-2"
              >
                <Plus className="w-4 h-4 text-white" /> Add New Product
              </button>
            </div>

            {/* Products Table / Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 flex flex-col justify-between hover:border-slate-300 shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="aspect-video rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center overflow-hidden relative">
                      <img
                        src={prod.images?.[0] || 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=400&q=80'}
                        alt={prod.name}
                        className="w-full h-full object-contain"
                      />
                      <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200">
                        {prod.condition}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{prod.category}</span>
                      <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{prod.name}</h3>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1">{prod.description}</p>
                    </div>

                    <div className="flex items-baseline gap-2 pt-2 border-t border-slate-200">
                      <span className="text-base font-black text-blue-700">
                        ₹{prod.sellingPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        ₹{prod.strikedPrice.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {/* Delivery Fee Setting Tag */}
                    <div className="text-[11px] text-slate-500">
                      {prod.deliveryFeeApplicable === false ? (
                        <span className="text-emerald-700 font-semibold">Delivery Fee: Free (Not Applicable)</span>
                      ) : prod.customDeliveryFee ? (
                        <span className="text-amber-700 font-semibold">Delivery Fee: Custom (₹{prod.customDeliveryFee})</span>
                      ) : (
                        <span>Delivery Fee: Auto Standard Rule</span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-slate-200">
                    <button
                      onClick={() => handleOpenEditProduct(prod)}
                      className="flex-1 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center gap-1.5 border border-blue-200"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-blue-600" /> Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(prod.id, prod.name)}
                      disabled={isDeletingProductId === prod.id}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs border border-rose-200 disabled:opacity-50 flex items-center justify-center"
                      title="Delete Product"
                    >
                      {isDeletingProductId === prod.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                      ) : (
                        <Trash2 className="w-4 h-4 text-rose-600" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: NOTICES MANAGEMENT */}
        {/* ========================================================================= */}
        {activeTab === 'notices' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Top Notice Banner Management</h2>
                <p className="text-xs text-slate-500">
                  Notices auto-cycle above the Hero section on the homepage.
                </p>
              </div>
              <button
                onClick={() => setIsNoticeModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4 text-white" /> Add Notice
              </button>
            </div>

            <div className="space-y-3">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-4 text-xs shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-bold uppercase text-[10px]">
                      {n.type}
                    </span>
                    <span className="text-slate-800 font-medium">{n.text}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteNotice(n.id)}
                    disabled={isDeletingNoticeId === n.id}
                    className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors disabled:opacity-50 flex items-center justify-center"
                  >
                    {isDeletingNoticeId === n.id ? (
                      <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: HERO SLIDES MANAGEMENT */}
        {/* ========================================================================= */}
        {activeTab === 'hero' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Hero Slider & Showcase Management</h2>
                <p className="text-xs text-slate-500">
                  Left dynamic content and right sliding image cards on homepage hero.
                </p>
              </div>
              <button
                onClick={() => setIsHeroModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4 text-white" /> Add Hero Slide
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {heroSlides.map((slide) => (
                <div key={slide.id} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
                  <div className="aspect-video rounded-xl overflow-hidden bg-slate-100 relative">
                    <img src={slide.imageUrl} alt={slide.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-blue-700 border border-slate-200">
                      {slide.tag}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{slide.title}</h3>
                    <p className="text-xs text-slate-500">{slide.subtitle}</p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200 text-xs">
                    <span className="text-amber-700 font-bold">{slide.highlight}</span>
                    <button
                      onClick={() => handleDeleteHeroSlide(slide.id)}
                      disabled={isDeletingHeroId === slide.id}
                      className="p-1 text-slate-400 hover:text-rose-600 disabled:opacity-50 flex items-center justify-center"
                    >
                      {isDeletingHeroId === slide.id ? (
                        <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: QR CODE & UPI SETTINGS */}
        {/* ========================================================================= */}
        {activeTab === 'qrcode' && (
          <div className="max-w-2xl bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Payment QR Code & UPI Configuration</h2>
              <p className="text-xs text-slate-500">
                This QR Code and UPI ID will be displayed in the 10-minute payment countdown screen during checkout.
              </p>
            </div>

            <form onSubmit={handleSaveQRCode} className="space-y-5">
              {/* Direct QR Image Upload Section */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <QrCode className="w-4 h-4 text-blue-600" />
                    <span>Upload QR Code Image</span>
                  </label>
                  {qrForm.qrImageUrl && (
                    <button
                      type="button"
                      onClick={() => setQrForm({ ...qrForm, qrImageUrl: '' })}
                      className="text-[11px] text-rose-600 hover:text-rose-700 font-semibold"
                    >
                      Clear QR Image
                    </button>
                  )}
                </div>

                {/* Upload Action Box */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {/* File Upload Drop Area */}
                  <div
                    onClick={() => qrFileInputRef.current?.click()}
                    className="flex-1 w-full border-2 border-dashed border-slate-300 hover:border-blue-500 bg-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all text-center group"
                  >
                    <input
                      ref={qrFileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleQRImageUpload(file);
                      }}
                    />
                    <div className="w-10 h-10 rounded-xl bg-blue-50 group-hover:bg-blue-100 text-blue-600 flex items-center justify-center transition-colors">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 group-hover:text-blue-700">
                        {isUploadingQR ? 'Uploading QR Code...' : 'Click to Upload QR Image Directly'}
                      </p>
                      <p className="text-[11px] text-slate-500">PNG, JPG, WEBP, or SVG file</p>
                    </div>
                  </div>

                  {/* QR Image Preview */}
                  {qrForm.qrImageUrl ? (
                    <div className="w-28 h-28 rounded-2xl bg-white p-2 border-2 border-blue-400 flex flex-col items-center justify-center shrink-0 shadow-sm relative group">
                      <img
                        src={qrForm.qrImageUrl}
                        alt="Uploaded QR Code Preview"
                        className="w-full h-full object-contain rounded-lg"
                      />
                      <span className="absolute bottom-1 bg-slate-900/90 text-white text-[9px] px-1.5 py-0.5 rounded font-mono font-bold">
                        Live Preview
                      </span>
                    </div>
                  ) : (
                    <div className="w-28 h-28 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center shrink-0 text-slate-400 text-center p-2">
                      <QrCode className="w-8 h-8 mb-1 opacity-60 text-slate-400" />
                      <span className="text-[10px]">No image set (Uses Dynamic UPI)</span>
                    </div>
                  )}
                </div>

                {/* Optional direct URL input */}
                <div className="space-y-1 pt-2 border-t border-slate-200">
                  <label className="text-[11px] font-medium text-slate-500">
                    Or Paste Direct QR Image URL (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="https://... or uploaded image URL"
                    value={qrForm.qrImageUrl}
                    onChange={(e) => setQrForm({ ...qrForm, qrImageUrl: e.target.value })}
                    className="w-full bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">UPI ID</label>
                  <input
                    type="text"
                    required
                    value={qrForm.upiId}
                    onChange={(e) => setQrForm({ ...qrForm, upiId: e.target.value })}
                    className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-300 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Payee Name</label>
                  <input
                    type="text"
                    required
                    value={qrForm.payeeName}
                    onChange={(e) => setQrForm({ ...qrForm, payeeName: e.target.value })}
                    className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Payment Instructions</label>
                <textarea
                  rows={3}
                  value={qrForm.instructions}
                  onChange={(e) => setQrForm({ ...qrForm, instructions: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-300 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSavingQR}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm cursor-pointer transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSavingQR ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Saving Payment QR Settings...</span>
                  </>
                ) : (
                  <span>Save Payment QR Code Settings</span>
                )}
              </button>
            </form>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: DELIVERY RULES & PRICING */}
        {/* ========================================================================= */}
        {activeTab === 'delivery' && (
          <div className="max-w-2xl bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Delivery Charge Calculation Rules</h2>
              <p className="text-xs text-slate-500">
                Configure minimum order threshold for free delivery and standard courier charge.
              </p>
            </div>

            <form onSubmit={handleSaveDeliverySettings} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Free Delivery Threshold (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={deliveryForm.minFreeDeliveryAmount}
                    onChange={(e) => setDeliveryForm({ ...deliveryForm, minFreeDeliveryAmount: Number(e.target.value) })}
                    className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-300 font-mono"
                  />
                  <span className="text-[11px] text-slate-500">Cart &gt; this amount gets Free Delivery (Default 500)</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Standard Delivery Fee (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={deliveryForm.standardDeliveryCharge}
                    onChange={(e) => setDeliveryForm({ ...deliveryForm, standardDeliveryCharge: Number(e.target.value) })}
                    className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-300 font-mono"
                  />
                  <span className="text-[11px] text-slate-500">Added when cart is below threshold (Default 100)</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                <span className="font-bold text-blue-700">Per-Product Override Rule:</span>
                <p className="text-slate-500">
                  In individual product settings, you can toggle "Delivery Fee Applicable" (Yes/No) and set a custom fee for heavy goods.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSavingDelivery}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSavingDelivery ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Saving Delivery Rules...</span>
                  </>
                ) : (
                  <span>Save Delivery Rules</span>
                )}
              </button>
            </form>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 7: SOCIAL MEDIA LINKS (ROUND ICONS) */}
        {/* ========================================================================= */}
        {activeTab === 'social' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Social Media Links & Round Icons</h2>
                <p className="text-xs text-slate-500">
                  Rendered as clickable round icon type buttons in Contact and Footer pages.
                </p>
              </div>
              <button
                onClick={() => setIsSocialModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4 text-white" /> Add Social Icon
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {socialLinks.map((soc) => (
                <div
                  key={soc.id}
                  className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3 text-xs shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 p-1.5 shrink-0 flex items-center justify-center">
                      <img src={soc.iconImage} alt={soc.platform} className="w-full h-full object-contain rounded-full" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block">{soc.platform}</span>
                      <a href={soc.link} target="_blank" rel="noreferrer" className="text-[11px] text-blue-600 hover:underline truncate block max-w-[150px]">
                        {soc.link}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteSocialLink(soc.id)}
                    disabled={isDeletingSocialId === soc.id}
                    className="p-2 text-slate-400 hover:text-rose-600 disabled:opacity-50 flex items-center justify-center"
                  >
                    {isDeletingSocialId === soc.id ? (
                      <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 8: CONTACT MESSAGES */}
        {/* ========================================================================= */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Contact Inquiries & Service Requests</h2>
                <p className="text-xs text-slate-500">
                  User inquiries submitted from the Contact page form.
                </p>
              </div>
              <button
                onClick={loadMessages}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-blue-700 text-xs border border-slate-200 flex items-center gap-1.5 shadow-xs"
              >
                <RefreshCw className="w-3.5 h-3.5 text-blue-600" /> Refresh
              </button>
            </div>

            {loadingMessages ? (
              <div className="p-8 text-center text-slate-500 bg-white rounded-2xl border border-slate-200 shadow-sm">Loading inquiries...</div>
            ) : contactMessages.length === 0 ? (
              <div className="p-8 text-center text-slate-500 bg-white rounded-2xl border border-slate-200 shadow-sm">No inquiries submitted yet.</div>
            ) : (
              <div className="space-y-3">
                {contactMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 text-xs shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
                      <div>
                        <span className="font-bold text-slate-900 text-sm">{msg.name}</span>
                        <span className="text-slate-500 ml-2">({msg.serviceType})</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-slate-400">{new Date(msg.createdAt).toLocaleString()}</span>
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          disabled={isDeletingMsgId === msg.id}
                          className="p-1 text-slate-400 hover:text-rose-600 disabled:opacity-50 flex items-center justify-center"
                        >
                          {isDeletingMsgId === msg.id ? (
                            <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="text-slate-700 text-sm leading-relaxed">{msg.message}</p>

                    <div className="flex items-center gap-4 text-slate-500 pt-1">
                      <span>Phone: <a href={`tel:${msg.phone}`} className="text-emerald-700 font-bold hover:underline">{msg.phone}</a></span>
                      {msg.email && <span>Email: <span className="text-slate-800">{msg.email}</span></span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* MODAL: ADD / EDIT PRODUCT */}
      {/* ========================================================================= */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="max-w-2xl w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h3 className="text-xl font-bold text-slate-900">
                {editingProductId ? 'Edit Product' : 'Add New Product to Inventory'}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dell Latitude 5400 i5 8th Gen 16GB 512GB SSD"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700">Category *</label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingCustomCategory(!isAddingCustomCategory);
                        if (!isAddingCustomCategory) {
                          setCustomCategoryInput('');
                        }
                      }}
                      className="text-[11px] text-blue-600 hover:text-blue-700 font-bold hover:underline"
                    >
                      {isAddingCustomCategory ? '← Choose Existing' : '+ Add New Category'}
                    </button>
                  </div>

                  {isAddingCustomCategory ? (
                    <div className="space-y-1">
                      <input
                        type="text"
                        required
                        placeholder="Type new category (e.g. Gaming Desktops)"
                        value={customCategoryInput}
                        onChange={(e) => {
                          setCustomCategoryInput(e.target.value);
                          setProductForm({ ...productForm, category: e.target.value });
                        }}
                        className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                        autoFocus
                      />
                      <p className="text-[10px] text-slate-500">
                        This category will automatically appear in product filters and search.
                      </p>
                    </div>
                  ) : (
                    <select
                      value={productForm.category}
                      onChange={(e) => {
                        if (e.target.value === '__ADD_NEW__') {
                          setIsAddingCustomCategory(true);
                          setCustomCategoryInput('');
                        } else {
                          setProductForm({ ...productForm, category: e.target.value });
                        }
                      }}
                      className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-300"
                    >
                      {availableCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                      <option value="__ADD_NEW__" className="text-blue-600 font-bold">
                        + Add New Category...
                      </option>
                    </select>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Item Condition</label>
                  <select
                    value={productForm.condition}
                    onChange={(e) => setProductForm({ ...productForm, condition: e.target.value as ProductCondition })}
                    className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-300"
                  >
                    <option value="New">Brand New</option>
                    <option value="Refurbished">Refurbished (Certified)</option>
                    <option value="Second Hand">Second Hand (Grade A+)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Selling Price (₹) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={productForm.sellingPrice || ''}
                    onChange={(e) => setProductForm({ ...productForm, sellingPrice: Number(e.target.value) })}
                    className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-300 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Striked MRP (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={productForm.strikedPrice || ''}
                    onChange={(e) => setProductForm({ ...productForm, strikedPrice: Number(e.target.value) })}
                    className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-300 font-mono"
                  />
                </div>
              </div>

              {/* Delivery Fee Applicable Columns as requested by user */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800">
                    Delivery Fee Applicable?
                  </label>
                  <div className="flex items-center gap-4 text-xs text-slate-700">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="deliveryApplicable"
                        checked={productForm.deliveryFeeApplicable === true}
                        onChange={() => setProductForm({ ...productForm, deliveryFeeApplicable: true })}
                        className="text-blue-600"
                      />
                      <span>Yes (Applicable)</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="deliveryApplicable"
                        checked={productForm.deliveryFeeApplicable === false}
                        onChange={() => setProductForm({ ...productForm, deliveryFeeApplicable: false, customDeliveryFee: undefined })}
                        className="text-blue-600"
                      />
                      <span>No (Free Delivery)</span>
                    </label>
                  </div>
                </div>

                {/* If Applicable is true, show custom delivery fee optional input */}
                {productForm.deliveryFeeApplicable && (
                  <div className="space-y-1 pt-2 border-t border-slate-200">
                    <label className="text-xs text-slate-700 font-semibold">
                      Custom Delivery Charge (Optional):
                    </label>
                    <input
                      type="number"
                      placeholder="Leave empty to use automatic standard cart rules, or enter custom fee e.g. 150"
                      value={productForm.customDeliveryFee ?? ''}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          customDeliveryFee: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                      className="w-full bg-white text-slate-900 text-xs px-3 py-2 rounded-xl border border-slate-300 font-mono"
                    />
                    <span className="text-[10px] text-slate-500">
                      If left empty, system uses standard cart rules (&lt; ₹500 adds ₹100).
                    </span>
                  </div>
                )}
              </div>

              {/* Product Description & Specs */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Short Description</label>
                <textarea
                  rows={2}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 text-sm px-4 py-2.5 rounded-xl border border-slate-300 resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">
                  Specifications (one bullet per line)
                </label>
                <textarea
                  rows={3}
                  placeholder="Intel Core i5 8th Gen Processor&#10;16GB DDR4 RAM / 512GB NVMe SSD&#10;14.0 Inch Full HD Display&#10;Original Dell Charger Included"
                  value={productForm.specifications}
                  onChange={(e) => setProductForm({ ...productForm, specifications: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 text-xs px-4 py-2.5 rounded-xl border border-slate-300 resize-none font-mono"
                />
              </div>

              {/* Images list (Direct Upload or URL with multi-image support) */}
              <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <label className="text-xs font-bold text-slate-800 block">
                      Product Photos & Images
                    </label>
                    <span className="text-[11px] text-slate-500">
                      Upload directly from your device OR paste image URLs
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Direct Upload Button */}
                    <label className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer shadow-sm flex items-center gap-1.5 transition-colors">
                      {uploadingProductImgIdx === 9999 ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                      ) : (
                        <Camera className="w-3.5 h-3.5 text-white" />
                      )}
                      <span>Direct Upload Photos</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={uploadingProductImgIdx === 9999}
                        className="hidden"
                        onChange={(e) => handleMultipleProductImagesUpload(e.target.files)}
                      />
                    </label>

                    {/* Add URL Slot Button */}
                    <button
                      type="button"
                      onClick={() => setProductForm({ ...productForm, images: [...productForm.images, ''] })}
                      className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-blue-700 font-semibold text-xs border border-slate-300 flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add URL</span>
                    </button>
                  </div>
                </div>

                {uploadingProductImgIdx === 9999 && (
                  <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 text-xs flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                    <span>Processing and uploading direct image files...</span>
                  </div>
                )}

                <div className="space-y-2.5">
                  {productForm.images.map((imgUrl, iIdx) => (
                    <div
                      key={iIdx}
                      className="p-2 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 shadow-xs"
                    >
                      {/* Image Thumbnail Preview */}
                      <div className="w-12 h-12 rounded-lg bg-slate-50 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center relative">
                        {uploadingProductImgIdx === iIdx ? (
                          <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                        ) : imgUrl.trim() ? (
                          <img
                            src={imgUrl}
                            alt={`Product #${iIdx + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.currentTarget as HTMLElement).style.opacity = '0.3';
                            }}
                          />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-slate-400" />
                        )}
                      </div>

                      {/* URL text input */}
                      <div className="flex-1 min-w-0">
                        <input
                          type="text"
                          placeholder={`Paste Image URL or Direct Upload for Photo #${iIdx + 1}`}
                          value={imgUrl}
                          onChange={(e) => {
                            const newImgs = [...productForm.images];
                            newImgs[iIdx] = e.target.value;
                            setProductForm({ ...productForm, images: newImgs });
                          }}
                          className="w-full bg-slate-50 focus:bg-white text-slate-900 text-xs px-3 py-2 rounded-lg border border-slate-300 font-mono focus:border-blue-500"
                        />
                      </div>

                      {/* Direct Upload / Replace Button for this specific image slot */}
                      <label
                        className="px-2.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs text-blue-700 font-semibold cursor-pointer flex items-center gap-1 shrink-0 transition-colors border border-slate-200"
                        title="Upload file from device"
                      >
                        {uploadingProductImgIdx === iIdx ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                        ) : (
                          <Upload className="w-3.5 h-3.5" />
                        )}
                        <span className="hidden sm:inline">Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingProductImgIdx === iIdx}
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleProductImageUpload(iIdx, file);
                          }}
                        />
                      </label>

                      {/* Remove Image Slot */}
                      {productForm.images.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const newImgs = productForm.images.filter((_, idx) => idx !== iIdx);
                            setProductForm({ ...productForm, images: newImgs });
                          }}
                          className="p-2 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors shrink-0"
                          title="Remove image"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingProduct}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-sm"
                >
                  {isSavingProduct && <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />}
                  <span>
                    {isSavingProduct
                      ? 'Saving Product...'
                      : editingProductId
                      ? 'Save Changes'
                      : 'Create Product'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADD NOTICE */}
      {/* ========================================================================= */}
      {isNoticeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">Add Notice to Top Banner</h3>
            <form onSubmit={handleSaveNotice} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs text-slate-700 font-semibold">Notice Text *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Free Laptop Health Checkup this week!"
                  value={noticeForm.text}
                  onChange={(e) => setNoticeForm({ ...noticeForm, text: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 text-xs px-3 py-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-700 font-semibold">Notice Type</label>
                <select
                  value={noticeForm.type}
                  onChange={(e) => setNoticeForm({ ...noticeForm, type: e.target.value as any })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 text-xs px-3 py-2.5 rounded-xl border border-slate-300"
                >
                  <option value="discount">Discount / Offer</option>
                  <option value="info">Info / Tip</option>
                  <option value="alert">Alert / Urgent</option>
                  <option value="update">Stock Update</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNoticeModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingNotice}
                  className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50 shadow-sm cursor-pointer"
                >
                  {isSavingNotice && <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />}
                  <span>{isSavingNotice ? 'Publishing...' : 'Publish Notice'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADD HERO SLIDE */}
      {/* ========================================================================= */}
      {isHeroModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">Add Hero Section Slide</h3>
            <form onSubmit={handleSaveHeroSlide} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Badge / Tag</label>
                <input
                  type="text"
                  value={heroForm.tag}
                  onChange={(e) => setHeroForm({ ...heroForm, tag: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Slide Heading Title *</label>
                <input
                  type="text"
                  required
                  value={heroForm.title}
                  onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Subtitle Description</label>
                <textarea
                  rows={2}
                  value={heroForm.subtitle}
                  onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 px-3 py-2 rounded-xl border border-slate-300 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Highlight Text</label>
                  <input
                    type="text"
                    value={heroForm.highlight}
                    onChange={(e) => setHeroForm({ ...heroForm, highlight: e.target.value })}
                    className="w-full bg-slate-50 focus:bg-white text-slate-900 px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">CTA Button Text</label>
                  <input
                    type="text"
                    value={heroForm.ctaText}
                    onChange={(e) => setHeroForm({ ...heroForm, ctaText: e.target.value })}
                    className="w-full bg-slate-50 focus:bg-white text-slate-900 px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              {/* Hero Slide Image Section (Direct Upload + URL) */}
              <div className="space-y-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <label className="font-semibold text-slate-800 flex items-center justify-between text-xs">
                  <span>Slide Background Image *</span>
                  {heroForm.imageUrl && (
                    <span className="text-[11px] text-emerald-600 font-semibold">✓ Image Active</span>
                  )}
                </label>

                {/* Direct Upload Button */}
                <label className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer shadow-sm transition-colors">
                  {isUploadingHeroImage ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Uploading Slide Image...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 text-white" />
                      <span>Direct Upload Image from Device</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    disabled={isUploadingHeroImage}
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleHeroImageUpload(f);
                    }}
                  />
                </label>

                <div className="flex items-center gap-2 my-1">
                  <div className="h-[1px] flex-1 bg-slate-200"></div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">OR PASTE IMAGE URL</span>
                  <div className="h-[1px] flex-1 bg-slate-200"></div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    required
                    placeholder="https://... or uploaded image URL"
                    value={heroForm.imageUrl}
                    onChange={(e) => setHeroForm({ ...heroForm, imageUrl: e.target.value })}
                    className="w-full bg-white text-slate-900 px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>

                {/* Live Banner Preview */}
                {heroForm.imageUrl && (
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-28 flex items-center justify-center group">
                    <img
                      src={heroForm.imageUrl}
                      alt="Hero Slide Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="absolute bottom-2 right-2 bg-slate-900/80 text-white backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-mono">
                      Live Preview
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsHeroModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingHero}
                  className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50 shadow-sm cursor-pointer"
                >
                  {isSavingHero && <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />}
                  <span>{isSavingHero ? 'Adding...' : 'Add Slide'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADD SOCIAL LINK */}
      {/* ========================================================================= */}
      {isSocialModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900">Add Social Media Icon & Link</h3>
            <p className="text-xs text-slate-500">
              Only this round icon will be visible in the contact form, redirecting users on click.
            </p>
            <form onSubmit={handleSaveSocialLink} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Platform Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. YouTube, Instagram, WhatsApp"
                  value={socialForm.platform}
                  onChange={(e) => setSocialForm({ ...socialForm, platform: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="space-y-2 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <label className="font-semibold text-slate-800 block text-xs">Round Icon Image (Direct Upload or URL)</label>

                {/* Direct upload */}
                <label className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-blue-700 font-semibold text-xs cursor-pointer border border-slate-200 transition-colors">
                  {isUploadingSocialIcon ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                  ) : (
                    <Upload className="w-3.5 h-3.5 text-blue-600" />
                  )}
                  <span>Direct Upload Icon Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={isUploadingSocialIcon}
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleSocialIconUpload(f);
                    }}
                  />
                </label>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    required
                    placeholder="https://... (PNG logo or round icon URL)"
                    value={socialForm.iconImage}
                    onChange={(e) => setSocialForm({ ...socialForm, iconImage: e.target.value })}
                    className="flex-1 bg-white text-slate-900 px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                  {socialForm.iconImage && (
                    <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0 p-1">
                      <img src={socialForm.iconImage} alt="Icon Preview" className="w-full h-full object-contain rounded-full" />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Redirect Target Link</label>
                <input
                  type="text"
                  required
                  placeholder="https://youtube.com/@... or https://instagram.com/..."
                  value={socialForm.link}
                  onChange={(e) => setSocialForm({ ...socialForm, link: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white text-slate-900 px-3 py-2 rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsSocialModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingSocial}
                  className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50 shadow-sm cursor-pointer"
                >
                  {isSavingSocial && <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />}
                  <span>{isSavingSocial ? 'Saving...' : 'Save Social Icon'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ENLARGE RECEIPT VIEWER */}
      {/* ========================================================================= */}
      {selectedReceiptUrl && (
        <div
          onClick={() => setSelectedReceiptUrl(null)}
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="max-w-2xl w-full bg-white border border-slate-200 rounded-3xl p-4 space-y-3 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center text-xs text-slate-700">
              <span className="font-bold text-slate-900 text-sm">Payment Screenshot Inspection</span>
              <button onClick={() => setSelectedReceiptUrl(null)} className="p-1 hover:text-slate-900 text-slate-500 font-bold">✕ Close</button>
            </div>
            <div className="max-h-[75vh] overflow-auto rounded-2xl bg-slate-100 flex items-center justify-center p-2 border border-slate-200">
              <img src={selectedReceiptUrl} alt="Receipt Full" className="max-w-full max-h-[70vh] object-contain rounded-xl" />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

