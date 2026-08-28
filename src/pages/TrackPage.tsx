import React, { useState, useEffect } from 'react';
import {
  Search,
  Truck,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  Phone,
  MapPin,
  Calendar,
  Layers,
  Loader2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../lib/api';
import { Order, OrderStatus } from '../types';

export const TrackPage: React.FC = () => {
  const { trackSearchQuery, setTrackSearchQuery, showToast } = useApp();
  const [searchInput, setSearchInput] = useState(trackSearchQuery || '');
  const [matchingOrders, setMatchingOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = async (query: string) => {
    if (!query.trim()) {
      showToast('Please enter your Order ID or Mobile Number', 'error');
      return;
    }

    try {
      setIsSearching(true);
      setHasSearched(true);
      const results = await api.trackOrders(query.trim());
      setMatchingOrders(results);
      if (results.length > 0) {
        setSelectedOrder(results[0]);
      } else {
        setSelectedOrder(null);
      }
    } catch (err: any) {
      showToast(err.message || 'Failed to search order status', 'error');
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    if (trackSearchQuery) {
      setSearchInput(trackSearchQuery);
      performSearch(trackSearchQuery);
    }
  }, [trackSearchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackSearchQuery(searchInput);
    performSearch(searchInput);
  };

  const stepsList: OrderStatus[] = [
    'Pending',
    'Order Accepted',
    'Order Processed',
    'On the Way',
    'Delivered',
  ];

  const getStepIndex = (status: OrderStatus) => {
    if (status === 'Rejected') return -1;
    return stepsList.indexOf(status);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-12 px-3 sm:px-6 lg:px-8 w-full max-w-full overflow-x-hidden transition-colors duration-200">
      <div className="max-w-5xl mx-auto space-y-10 w-full">
        
        {/* Header & Prominent Instruction Text as Requested */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Truck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Real-Time Order Verification & Dispatch Status
          </div>
          
          {/* User Requested exact text emphasis */}
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Track your orders with your mobile number or order ID
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Enter your 10-digit mobile number or unique Order ID (e.g., <span className="font-mono text-blue-700 dark:text-blue-400 font-bold">ORD-984910</span>) to view current verification, packing, and courier progress.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                id="track-search-input"
                required
                placeholder="Enter Mobile Number (e.g. 9849136933) or Order ID (e.g. ORD-123456)"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 text-slate-900 dark:text-white text-sm pl-4 pr-10 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 font-medium"
              />
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
            </div>

            <button
              type="submit"
              id="track-search-submit-btn"
              disabled={isSearching}
              className="py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-white" />
                  <span>Track Order</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Search Results Area */}
        {hasSearched && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {matchingOrders.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 text-center space-y-4 max-w-xl mx-auto shadow-sm">
                <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">No Orders Found</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  We could not find any active orders matching "<span className="text-slate-900 dark:text-white font-semibold">{searchInput}</span>". Please double-check your Order ID or phone number.
                </p>
                <div className="pt-2">
                  <a
                    href="tel:9849136933"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs hover:bg-emerald-100 dark:hover:bg-emerald-900 border border-emerald-200 dark:border-emerald-800"
                  >
                    <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> Call Naveen Kumar for Help: 9849136933
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* If user placed multiple orders, show selectable order pills */}
                {matchingOrders.length > 1 && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3 shadow-sm">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Found {matchingOrders.length} Orders for your account:
                      </span>
                      <span>Click any order below to view its details</span>
                    </div>

                    <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
                      {matchingOrders.map((ord) => {
                        const isSelected = selectedOrder?.id === ord.id;
                        return (
                          <button
                            key={ord.id}
                            onClick={() => setSelectedOrder(ord)}
                            className={`p-3 rounded-xl text-left shrink-0 transition-all border cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50 dark:bg-blue-950/80 border-blue-500 ring-2 ring-blue-200 dark:ring-blue-900 shadow-xs'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">{ord.id}</span>
                              <span
                                className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                                  ord.status === 'Rejected'
                                    ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                                    : ord.status === 'Delivered'
                                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                                    : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                                }`}
                              >
                                {ord.status}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                              ₹{ord.totalAmount.toLocaleString('en-IN')} • {new Date(ord.createdAt).toLocaleDateString()}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Selected Order Full Timeline & Card */}
                {selectedOrder && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-sm">
                    
                    {/* Header info */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-slate-500 dark:text-slate-400">Order ID:</span>
                          <span className="font-mono text-xl sm:text-2xl font-black text-blue-700 dark:text-blue-400">
                            {selectedOrder.id}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" /> Placed on{' '}
                          {new Date(selectedOrder.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>

                      {/* Current Status Badge */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Current Status:</span>
                        <span
                          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider ${
                            selectedOrder.status === 'Rejected'
                              ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                              : selectedOrder.status === 'Delivered'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                              : selectedOrder.status === 'Pending'
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                              : 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-300 dark:border-blue-800'
                          }`}
                        >
                          {selectedOrder.status || 'Pending'}
                        </span>
                      </div>
                    </div>

                    {/* Progress Step Timeline */}
                    {selectedOrder.status === 'Rejected' ? (
                      <div className="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-800 flex items-start gap-4">
                        <XCircle className="w-8 h-8 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h4 className="font-bold text-rose-900 dark:text-rose-200 text-base">Payment / Order Not Verified</h4>
                          <p className="text-xs sm:text-sm text-rose-800 dark:text-rose-300 leading-relaxed">
                            {selectedOrder.adminNote ||
                              'Your payment screenshot could not be matched with our UPI account or the product is currently out of stock. Please call Naveen Kumar at 9849136933 to resolve.'}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Order Fulfillment Timeline
                        </h3>

                        <div className="relative grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2">
                          {stepsList.map((step, idx) => {
                            const currentIdx = getStepIndex(selectedOrder.status);
                            const isCompleted = currentIdx >= idx;
                            const isCurrent = currentIdx === idx;

                            return (
                              <div
                                key={step}
                                className={`p-4 rounded-2xl border transition-all ${
                                  isCurrent
                                    ? 'bg-blue-50 dark:bg-blue-950/80 border-blue-500 ring-2 ring-blue-200 dark:ring-blue-900'
                                    : isCompleted
                                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300'
                                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500'
                                }`}
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                                    Step {idx + 1}
                                  </span>
                                  {isCompleted ? (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                  ) : (
                                    <Clock className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                                  )}
                                </div>
                                <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                                  {step}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {selectedOrder.adminNote && (
                          <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-300">
                            <span className="font-semibold text-blue-700 dark:text-blue-400">Store Update: </span>
                            {selectedOrder.adminNote}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Order Items & Customer Details Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                      
                      {/* Ordered Items (7 cols) */}
                      <div className="lg:col-span-7 space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Items in this Order ({selectedOrder.items?.length || 0})
                        </h4>

                        <div className="space-y-2">
                          {selectedOrder.items?.map((item, iIdx) => (
                            <div
                              key={iIdx}
                              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                            >
                              <div className="flex items-center gap-3">
                                {item.image && (
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-10 h-10 rounded-lg object-contain bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1 shrink-0"
                                  />
                                )}
                                <div>
                                  <span className="font-semibold text-slate-900 dark:text-white line-clamp-1">{item.name}</span>
                                  <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                                    Qty: {item.quantity} × ₹{item.sellingPrice.toLocaleString('en-IN')}
                                  </span>
                                </div>
                              </div>
                              <span className="font-bold text-slate-900 dark:text-white shrink-0">
                                ₹{(item.sellingPrice * item.quantity).toLocaleString('en-IN')}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex justify-between text-xs text-slate-700 dark:text-slate-300">
                          <span>Delivery Fee: ₹{selectedOrder.deliveryFee}</span>
                          <span className="font-bold text-slate-900 dark:text-white">
                            Total Paid: <strong className="text-blue-700 dark:text-blue-400">₹{selectedOrder.totalAmount.toLocaleString('en-IN')}</strong>
                          </span>
                        </div>
                      </div>

                      {/* Delivery Address & Receipt (5 cols) */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                          <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-rose-500" /> Delivery Address
                          </h4>
                          <p className="text-slate-900 dark:text-white font-semibold">{selectedOrder.customerName}</p>
                          <p className="text-slate-700 dark:text-slate-300">{selectedOrder.address}</p>
                          {selectedOrder.landmark && (
                            <p className="text-slate-500 dark:text-slate-400">Landmark: {selectedOrder.landmark}</p>
                          )}
                          <p className="text-slate-500 dark:text-slate-400">Pincode: {selectedOrder.pincode}</p>
                          <p className="text-emerald-700 dark:text-emerald-400 font-medium">Phone: +91 {selectedOrder.phoneNumber}</p>
                        </div>

                        {selectedOrder.receiptImage && (
                          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2 truncate">
                              <img
                                src={selectedOrder.receiptImage}
                                alt="Receipt preview"
                                className="w-9 h-9 rounded object-cover border border-slate-300 dark:border-slate-600"
                              />
                              <span className="text-slate-700 dark:text-slate-300 truncate">Payment Receipt Submitted</span>
                            </div>
                            <a
                              href={selectedOrder.receiptImage}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:underline font-semibold shrink-0"
                            >
                              View
                            </a>
                          </div>
                        )}
                      </div>

                    </div>

                  </div>
                )}

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
