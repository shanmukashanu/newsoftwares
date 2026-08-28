import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Truck,
  MapPin,
  QrCode,
  Clock,
  Upload,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { api } from '../lib/api';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartItemsCount,
    cartSubtotal,
    calculatedDeliveryFee,
    isFreeDeliveryEligible,
    cartGrandTotal,
    deliverySettings,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    qrCode,
    setCurrentPage,
    setTrackSearchQuery,
    showToast,
  } = useApp();

  // Multi-step Checkout Flow: 'cart' -> 'address' -> 'payment' -> 'success'
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'address' | 'payment' | 'success'>('cart');

  // Customer Address State
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pincode, setPincode] = useState('515201');

  // Payment State
  const [timerSeconds, setTimerSeconds] = useState(600); // 10 minutes (600s)
  const [receiptImage, setReceiptImage] = useState<string>('');
  const [utrNumber, setUtrNumber] = useState('');
  const [isUploadingReceipt, setIsUploadingReceipt] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string>('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [completedOrderDetails, setCompletedOrderDetails] = useState<{
    id: string;
    totalAmount: number;
    customerName: string;
    phoneNumber: string;
    address: string;
    itemCount: number;
    receiptImage: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // 10-Minute Payment Countdown Timer
  useEffect(() => {
    if (checkoutStep !== 'payment') return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [checkoutStep]);

  // Format timer into mm:ss
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle Receipt Upload
  const handleReceiptFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please upload an image file (PNG, JPG, JPEG, Screenshot)', 'error');
      return;
    }

    setIsUploadingReceipt(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const base64 = event.target?.result as string;
        // Upload to server / cloudinary
        const uploadedUrl = await api.uploadImage(base64, `receipt-${Date.now()}`);
        setReceiptImage(uploadedUrl);
        showToast('Payment receipt uploaded successfully!', 'success');
      } catch (err: any) {
        showToast(err.message || 'Failed to upload receipt', 'error');
      } finally {
        setIsUploadingReceipt(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Handle Address Submit -> Go to Payment
  const handleProceedToPay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phoneNumber.trim() || !address.trim()) {
      showToast('Please fill in your name, phone number, and delivery address', 'error');
      return;
    }
    setTimerSeconds(600); // Reset 10 minutes timer
    setCheckoutStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Final Order Submission
  const handlePlaceOrder = async () => {
    if (!receiptImage) {
      showToast('Please upload your payment screenshot/receipt to proceed', 'error');
      return;
    }

    try {
      setIsSubmittingOrder(true);

      const paidAmount = cartGrandTotal;
      const orderCustomerName = customerName.trim();
      const orderPhone = phoneNumber.trim();
      const orderAddress = address.trim();
      const orderItemCount = cartItemsCount;

      const orderPayload = {
        customerName: orderCustomerName,
        phoneNumber: orderPhone,
        address: orderAddress,
        landmark: landmark.trim(),
        pincode: pincode.trim(),
        items: cart.map((item) => ({
          productId: item.product.id,
          name: item.product.name,
          sellingPrice: item.product.sellingPrice,
          strikedPrice: item.product.strikedPrice,
          quantity: item.quantity,
          image: item.product.images?.[0] || '',
          condition: item.product.condition,
          deliveryFeeApplicable: item.product.deliveryFeeApplicable,
          customDeliveryFee: item.product.customDeliveryFee,
        })),
        itemsTotal: cartSubtotal,
        deliveryFee: calculatedDeliveryFee,
        totalAmount: paidAmount,
        receiptImage,
        utrNumber: utrNumber.trim(),
      };

      const createdOrder = await api.placeOrder(orderPayload);
      setConfirmedOrderId(createdOrder.id);
      setCompletedOrderDetails({
        id: createdOrder.id,
        totalAmount: Number(createdOrder.totalAmount) || paidAmount,
        customerName: orderCustomerName,
        phoneNumber: orderPhone,
        address: orderAddress,
        itemCount: orderItemCount,
        receiptImage,
      });
      clearCart();
      setCheckoutStep('success');

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // ignore confetti errors
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      showToast(err.message || 'Failed to place order. Please try again.', 'error');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const handleCopyUpi = () => {
    const upi = qrCode?.upiId || '9849136933@upi';
    navigator.clipboard.writeText(upi);
    setCopiedUpi(true);
    showToast('UPI ID copied to clipboard!', 'info');
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  // ---------------- STEP 4: ORDER SUCCESS VIEW ----------------
  if (checkoutStep === 'success') {
    const displayPaid = completedOrderDetails?.totalAmount ?? cartGrandTotal;
    const displayCustomer = completedOrderDetails?.customerName || customerName;
    const displayPhone = completedOrderDetails?.phoneNumber || phoneNumber;
    const displayAddress = completedOrderDetails?.address || address;

    return (
      <div className="min-h-[80vh] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-16 px-4 flex items-center justify-center transition-colors duration-200">
        <div className="max-w-xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-lg text-center space-y-6 animate-in zoom-in-95">
          <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto ring-8 ring-emerald-50 dark:ring-emerald-950/50">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Order Placed Successfully!</h1>
            <p className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">
              Payment receipt received. We will verify and update soon!
            </p>
          </div>

          {/* Generated Order ID Pill */}
          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 space-y-1">
            <span className="text-xs text-blue-700 dark:text-blue-400 uppercase tracking-wider font-semibold">
              Your Tracking Order Number
            </span>
            <div className="text-2xl sm:text-3xl font-black text-blue-700 dark:text-blue-400 font-mono tracking-wider">
              {confirmedOrderId}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 pt-1">
              Save this number or track with mobile: <strong className="text-slate-900 dark:text-white">{displayPhone}</strong>
            </p>
          </div>

          {/* Order Details Brief */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 text-left space-y-2.5 shadow-inner">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400">Customer Name:</span>
              <span className="font-bold text-slate-900 dark:text-white">{displayCustomer}</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400">Total Amount Paid:</span>
              <span className="font-black text-blue-700 dark:text-blue-400 text-base">
                ₹{displayPaid.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-200 dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400">Mobile Number:</span>
              <span className="font-medium text-emerald-700 dark:text-emerald-400">{displayPhone}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-slate-500 dark:text-slate-400">Delivery Address:</span>
              <span className="font-medium text-slate-800 dark:text-slate-200 text-right max-w-[240px] truncate leading-relaxed">
                {displayAddress}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              id="success-track-btn"
              onClick={() => {
                setTrackSearchQuery(confirmedOrderId);
                setCurrentPage('track');
              }}
              className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Track Order Progress Now</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={() => setCurrentPage('products')}
              className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- EMPTY CART VIEW ----------------
  if (cart.length === 0 && checkoutStep === 'cart') {
    return (
      <div className="min-h-[70vh] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-16 px-4 flex items-center justify-center transition-colors duration-200">
        <div className="max-w-md w-full text-center space-y-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
          <div className="w-20 h-20 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
            <ShoppingCart className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Cart is Empty</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Browse our inventory of refurbished laptops, solar cameras, printers, and accessories.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('products')}
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm cursor-pointer"
          >
            Explore All Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-10 px-3 sm:px-6 lg:px-8 w-full max-w-full overflow-x-hidden transition-colors duration-200">
      <div className="max-w-7xl mx-auto space-y-8 w-full">
        
        {/* Checkout Header & Steps Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {checkoutStep === 'cart' && 'Shopping Cart & Delivery Summary'}
              {checkoutStep === 'address' && 'Customer Delivery Address'}
              {checkoutStep === 'payment' && 'Payment QR Code & Receipt Upload'}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Sri Naveen Electronics • Safe Delivery & Verified Quality Guarantee
            </p>
          </div>

          {/* Stepper indicator */}
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span
              onClick={() => setCheckoutStep('cart')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                checkoutStep === 'cart'
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              1. Cart
            </span>
            <span className="text-slate-400 dark:text-slate-600">→</span>
            <span
              onClick={() => cart.length > 0 && setCheckoutStep('address')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                checkoutStep === 'address'
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              2. Address
            </span>
            <span className="text-slate-400 dark:text-slate-600">→</span>
            <span
              className={`px-3 py-1.5 rounded-lg transition-all ${
                checkoutStep === 'payment'
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600'
              }`}
            >
              3. Payment
            </span>
          </div>
        </div>

        {/* ---------------- STEP 1: CART ITEMS VIEW ---------------- */}
        {checkoutStep === 'cart' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Cart Items List (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pb-2 font-medium">
                <span>Items in your cart ({cartItemsCount})</span>
                <button
                  onClick={clearCart}
                  className="text-rose-600 dark:text-rose-400 hover:text-rose-700 font-semibold cursor-pointer"
                >
                  Clear Cart
                </button>
              </div>

              {cart.map((item) => {
                const p = item.product;
                const img = p.images?.[0] || 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=400&q=80';
                const itemTotal = p.sellingPrice * item.quantity;

                return (
                  <div
                    key={p.id}
                    className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-sm"
                  >
                    {/* Left: Image & Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-20 h-20 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                        <img src={img} alt={p.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                            {p.condition}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">{p.category}</span>
                        </div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">{p.name}</h3>
                        <div className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                          ₹{p.sellingPrice.toLocaleString('en-IN')}{' '}
                          <span className="text-slate-500 dark:text-slate-400 font-normal">each</span>
                        </div>

                        {/* Delivery fee flag */}
                        <div className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1">
                          <Truck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          {p.deliveryFeeApplicable === false ? (
                            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Free Delivery Item</span>
                          ) : p.customDeliveryFee ? (
                            <span className="text-amber-800 dark:text-amber-300">Custom Delivery: ₹{p.customDeliveryFee}</span>
                          ) : (
                            <span>Standard Delivery Rule Applies</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right: Quantity controls & Subtotal */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200 dark:border-slate-800">
                      <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1">
                        <button
                          onClick={() => updateCartQuantity(p.id, item.quantity - 1)}
                          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-slate-900 dark:text-white font-mono">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(p.id, item.quantity + 1)}
                          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[90px]">
                        <div className="font-extrabold text-slate-900 dark:text-white text-base">
                          ₹{itemTotal.toLocaleString('en-IN')}
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(p.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Price Breakdown & Delivery Summary (4 cols) */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-sm sticky top-28">
              <h2 className="text-lg font-black text-slate-900 dark:text-white pb-3 border-b border-slate-200 dark:border-slate-800">
                Order Price Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-700 dark:text-slate-300">
                  <span>Items Subtotal ({cartItemsCount} items):</span>
                  <span className="font-bold text-slate-900 dark:text-white">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>

                {/* Delivery Charge Calculation Box */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Delivery Charges:
                    </span>
                    {calculatedDeliveryFee === 0 ? (
                      <span className="font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                        FREE DELIVERY
                      </span>
                    ) : (
                      <span className="font-bold text-amber-800 dark:text-amber-300">
                        +₹{calculatedDeliveryFee}
                      </span>
                    )}
                  </div>

                  {/* Delivery Rule Explanation */}
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-tight">
                    {isFreeDeliveryEligible
                      ? `✨ Free delivery unlocked! (Cart value above ₹${deliverySettings.minFreeDeliveryAmount})`
                      : `Add ₹${deliverySettings.minFreeDeliveryAmount - cartSubtotal} more for Free Delivery (Orders under ₹${deliverySettings.minFreeDeliveryAmount} have ₹${deliverySettings.standardDeliveryCharge} delivery charge).`}
                  </p>
                </div>

                {/* Grand Total */}
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-between items-baseline">
                  <div>
                    <span className="text-base font-bold text-slate-900 dark:text-white block">Total Amount:</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Inclusive of all taxes & delivery</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-blue-700 dark:text-blue-400">
                    ₹{cartGrandTotal.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Proceed to Buy Button */}
              <button
                id="cart-proceed-buy-btn"
                onClick={() => {
                  setCheckoutStep('address');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>Proceed to Buy</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-600 dark:text-slate-400 text-center font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>100% Genuine Devices & Tested Spares</span>
              </div>
            </div>

          </div>
        )}

        {/* ---------------- STEP 2: ADDRESS FORM VIEW ---------------- */}
        {checkoutStep === 'address' && (
          <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="space-y-1 pb-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-rose-500" />
                <span>Delivery Address Details</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Please provide accurate contact & location details for delivery in Hindupuram and nearby areas.
              </p>
            </div>

            <form onSubmit={handleProceedToPay} className="space-y-4" id="checkout-address-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Customer Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="address-name-input"
                    required
                    placeholder="e.g. Ramesh Reddy"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Phone / Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="address-phone-input"
                    required
                    placeholder="e.g. 9849136933"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Full House / Shop / Street Address <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="address-full-textarea"
                  required
                  rows={3}
                  placeholder="e.g. Door No. 4/12, Near Clock Tower, Main Bazaar, Hindupuram..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Nearby Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    id="address-landmark-input"
                    placeholder="e.g. Opposite State Bank / Railway Station"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Pincode <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="address-pincode-input"
                    required
                    placeholder="515201"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Order total reminder */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block">Payable Total:</span>
                  <span className="text-lg font-bold text-blue-700 dark:text-blue-400">
                    ₹{cartGrandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-right text-slate-600 dark:text-slate-400">
                  <span>{cartItemsCount} Items • Delivery: ₹{calculatedDeliveryFee}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="py-3 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Back to Cart
                </button>

                <button
                  type="submit"
                  id="proceed-to-pay-btn"
                  className="flex-1 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Pay</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ---------------- STEP 3: PAYMENT & RECEIPT UPLOAD VIEW ---------------- */}
        {checkoutStep === 'payment' && (
          <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm animate-in fade-in">
            
            {/* Header & 10-Minute Decreasing Countdown Timer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span>Scan & Pay with UPI</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Google Pay, PhonePe, Paytm, BHIM, Cred or any UPI App
                </p>
              </div>

              {/* 10-Minute Timer Badge */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 font-mono font-bold text-sm w-fit shadow-xs">
                <Clock className="w-4 h-4 text-rose-600 dark:text-rose-400 animate-pulse" />
                <span>Time Left: {formatTimer(timerSeconds)}</span>
              </div>
            </div>

            {/* Total Amount to Pay Banner */}
            <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-blue-700 dark:text-blue-400 uppercase tracking-wider font-semibold">
                  Total Payable Amount
                </span>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  ₹{cartGrandTotal.toLocaleString('en-IN')}
                </div>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 font-bold">
                Order for {customerName}
              </span>
            </div>

            {/* QR Code Container (Managed by Admin) */}
            <div className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4 text-center">
              <div className="p-3 bg-white rounded-2xl shadow-md border-4 border-blue-400">
                <img
                  src={
                    qrCode?.qrImageUrl ||
                    `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=9849136933@upi%26pn=Naveen%20Kumar%20Electronics%26am=${cartGrandTotal}%26cu=INR`
                  }
                  alt="UPI Payment QR Code"
                  className="w-52 h-52 object-contain"
                />
              </div>

              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Payee: {qrCode?.payeeName || 'Naveen Kumar (Sri Naveen Electronics)'}
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className="font-mono text-xs text-blue-800 dark:text-blue-300 bg-white dark:bg-slate-900 px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 font-bold">
                    UPI ID: {qrCode?.upiId || '9849136933@upi'}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                    title="Copy UPI ID"
                  >
                    {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />}
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md">
                {qrCode?.instructions ||
                  'Open your UPI App > Scan QR > Verify Naveen Kumar > Pay the exact amount > Take a screenshot and upload receipt below.'}
              </p>
            </div>

            {/* Receipt / Screenshot Upload Section */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
                Upload Payment Screenshot / Receipt <span className="text-rose-500">*</span>
              </label>

              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleReceiptFileChange}
                className="hidden"
                id="receipt-file-input"
              />

              {receiptImage ? (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-400 dark:border-emerald-700 flex items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={receiptImage}
                      alt="Payment Receipt Preview"
                      className="w-14 h-14 rounded-xl object-cover border border-emerald-400 ring-2 ring-emerald-200"
                    />
                    <div>
                      <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> Payment Receipt Attached
                      </span>
                      <p className="text-xs text-slate-900 dark:text-white font-semibold mt-0.5">
                        Amount Paid: <span className="text-blue-700 dark:text-blue-400 font-extrabold">₹{cartGrandTotal.toLocaleString('en-IN')}</span>
                      </p>
                      <p className="text-[10px] text-slate-600 dark:text-slate-400">Click below to submit & complete order</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={isUploadingReceipt}
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs text-slate-700 dark:text-slate-300 font-semibold cursor-pointer disabled:opacity-50"
                  >
                    Change
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => !isUploadingReceipt && fileInputRef.current?.click()}
                  className={`border-2 border-dashed ${
                    isUploadingReceipt
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/60'
                      : 'border-slate-300 dark:border-slate-700 hover:border-blue-500 bg-slate-50 dark:bg-slate-800 hover:bg-white dark:hover:bg-slate-800/80'
                  } rounded-2xl p-6 text-center cursor-pointer transition-all space-y-2 group`}
                >
                  {isUploadingReceipt ? (
                    <Loader2 className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto animate-spin" />
                  ) : (
                    <Upload className="w-8 h-8 text-blue-600 dark:text-blue-400 group-hover:scale-110 mx-auto transition-transform" />
                  )}
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {isUploadingReceipt ? 'Uploading & Processing Screenshot...' : 'Click to Upload Payment Screenshot'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {isUploadingReceipt
                        ? 'Please wait a moment while your image is verified and uploaded'
                        : 'Supports JPG, PNG, Screenshots from PhonePe / GPay / Paytm'}
                    </p>
                  </div>
                </div>
              )}

              {/* Optional UTR / Ref Number */}
              <div className="space-y-1 pt-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  UPI Reference / UTR Number (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 482910482910"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Complete Order Button */}
            <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                id="submit-payment-order-btn"
                disabled={isSubmittingOrder || isUploadingReceipt || !receiptImage}
                onClick={handlePlaceOrder}
                className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmittingOrder ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-white" />
                    <span>Verifying & Submitting Order...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-white" /> Submit Receipt & Place Order (₹{cartGrandTotal.toLocaleString('en-IN')})
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setCheckoutStep('address')}
                className="w-full py-2.5 rounded-xl bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold cursor-pointer"
              >
                Back to Address Step
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
