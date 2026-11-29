import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  CheckCircle2,
  MapPin,
  Tag,
  Wallet,
  ArrowRight,
} from 'lucide-react';
import { Dish } from '../data/ghorerData';

export interface CartItem {
  dish: Dish;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
  neighborhood: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  neighborhood,
}) => {
  const [promoInput, setPromoInput] = useState('MAA15');
  const [promoApplied, setPromoApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'bKash' | 'Nagad' | 'COD'>('bKash');
  const [customerName, setCustomerName] = useState('Tanvir Ahmed');
  const [customerPhone, setCustomerPhone] = useState('01712-345678');
  const [address, setAddress] = useState('Mess #4, Road 11, Block C');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
  const deliveryFee = subtotal >= 200 || subtotal === 0 ? 0 : 20;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'MAA15') {
      setPromoApplied(true);
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `GR-ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    setConfirmedOrderId(orderNum);
    onClearCart();
  };

  const handleResetAndClose = () => {
    setConfirmedOrderId(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-on-surface/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-surface h-full shadow-2xl flex flex-col overflow-hidden">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant/40 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-display text-xl font-bold text-on-surface">Your Tiffin Box</h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close tiffin drawer"
            className="w-9 h-9 rounded-lg bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-on-surface cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {confirmedOrderId ? (
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-on-surface">
                  Order #{confirmedOrderId} Confirmed
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Your home chef has started preparing your fresh meal batch. Rider dispatch in
                  25–35 mins.
                </p>
              </div>
              <div className="bg-surface-container-low rounded-xl p-4 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Recipient</span>
                  <span className="font-semibold text-on-surface">{customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Delivery Hub</span>
                  <span className="font-semibold text-on-surface">{neighborhood}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Address</span>
                  <span className="font-semibold text-on-surface">{address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Payment Method</span>
                  <span className="font-semibold text-primary">{paymentMethod}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full py-3 rounded-xl bg-primary text-on-primary font-semibold text-sm hover:bg-primary-container transition-colors cursor-pointer"
              >
                Continue Exploring Meals
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-surface-container text-primary flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface">
                Your Tiffin Box is Empty
              </h3>
              <p className="text-sm text-on-surface-variant max-w-xs mx-auto">
                Add freshly cooked dishes like Rui Macher Kalia, 5-Item Bhorta, or Student Dim Bhuna
                to get started.
              </p>
            </div>
          ) : (
            <>
              {/* Delivery Hub Info */}
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-container-low text-xs">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <span className="font-semibold text-on-surface block">
                    Delivering to {neighborhood}
                  </span>
                  <span className="text-on-surface-variant">
                    Free delivery on orders ৳200+ · Eco thermal tiffin
                  </span>
                </div>
              </div>

              {/* Cart Items */}
              <div className="space-y-3">
                {items.map(({ dish, quantity }) => (
                  <div
                    key={dish.id}
                    className="p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-on-surface truncate">{dish.title}</h4>
                      <p className="text-xs text-on-surface-variant truncate">
                        by {dish.chefName} · ৳{dish.price} each
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="inline-flex items-center bg-surface-container rounded-lg p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(dish.id, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center rounded bg-surface-container-lowest text-on-surface hover:text-primary cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(dish.id, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center rounded bg-surface-container-lowest text-on-surface hover:text-primary cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(dish.id)}
                          aria-label={`Remove ${dish.title}`}
                          className="p-1.5 text-on-surface-variant hover:text-error cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-base font-bold text-primary tabular-nums">
                        ৳{(dish.price * quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="p-3.5 rounded-xl bg-surface-container-low space-y-2">
                <label className="text-xs font-semibold text-on-surface flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-primary" />
                  Student Promo Code (Try MAA15)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:border-primary"
                    placeholder="Enter promo code"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2 rounded-lg bg-secondary-fixed text-on-secondary-fixed text-xs font-bold hover:bg-secondary-fixed-dim transition-colors cursor-pointer"
                  >
                    {promoApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-xs font-semibold text-tertiary">
                    15% student concession applied (-৳{discount})
                  </p>
                )}
              </div>

              {/* Delivery Verification Form */}
              <form id="tiffin-checkout-form" onSubmit={handleCheckout} className="space-y-3">
                <h3 className="text-sm font-bold text-on-surface">Delivery Details &amp; Payment</h3>
                <div className="grid grid-cols-1 gap-2.5">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-3 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm focus:outline-none focus:border-primary"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Mobile Number (e.g. 01712-XXXXXX)"
                    className="w-full px-3 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm focus:outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Mess / House / Flat No."
                    className="w-full px-3 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                {/* Payment Method Selector */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {(['bKash', 'Nagad', 'COD'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 px-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-lowest text-on-surface border-outline-variant/50 hover:bg-surface-container'
                      }`}
                    >
                      {method === 'COD' ? 'Cash on Delivery' : method}
                    </button>
                  ))}
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Totals & Confirm Button */}
        {items.length > 0 && !confirmedOrderId && (
          <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/40 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">৳{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-tertiary font-medium">
                  <span>MAA15 Discount (15%)</span>
                  <span className="tabular-nums">-৳{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-on-surface-variant">
                <span>Rider Delivery</span>
                <span className="tabular-nums font-medium">
                  {deliveryFee === 0 ? 'FREE' : `৳${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-on-surface pt-2 border-t border-outline-variant/40">
                <span>Total Payable</span>
                <span className="text-primary tabular-nums">৳{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              form="tiffin-checkout-form"
              className="w-full py-3.5 px-4 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <Wallet className="w-4 h-4" />
              <span>Confirm Order · ৳{total.toLocaleString('en-IN')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
