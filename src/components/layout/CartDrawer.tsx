import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { DeviceVisual } from '../ui/DeviceVisual';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    cartSubtotalInr,
    formatPrice,
    updateQuantity,
    removeFromCart,
    clearCart,
    showToast,
    navigate,
  } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setCartOpen]);

  const totalSavingsInr = cart.reduce(
    (sum, item) => sum + (item.product.msrpInr - item.product.priceInr) * item.quantity,
    0
  );

  const handleDemoCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setCheckedOut(false);
      setCartOpen(false);
      showToast('Demo order placed! No real payment was processed.');
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#0E1111]/60 backdrop-blur-xs"
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[420px] bg-[#F7F7F5] h-full flex flex-col shadow-2xl border-l border-[#E2E4E0]"
            aria-label="Shopping Bag"
          >
        {/* Header */}
        <div className="flex items-center justify-between px-5 h-16 bg-white border-b border-[#E2E4E0]">
          <div>
            <h2 className="font-display text-base font-semibold text-[#111315]">
              Your Bag
            </h2>
            <p className="text-[11px] text-[#5C636A]">
              Illustrative Demo Cart · Free Insured Shipping
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="w-8 h-8 rounded-lg bg-[#F7F7F5] border border-[#E2E4E0] flex items-center justify-center text-[#111315] hover:border-[#C9CCC6] cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <CheckCircle2 className="w-12 h-12 text-[#0F766E] mb-3" />
              <h3 className="font-display text-lg font-semibold text-[#111315]">
                Demo Checkout Confirmed
              </h3>
              <p className="text-sm text-[#5C636A] mt-1">
                This is a simulated checkout interaction. Clearing demo bag...
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
              <div className="w-14 h-14 rounded-2xl bg-[#EFEFEA] flex items-center justify-center mb-4 text-[#5C636A]">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="font-display text-base font-semibold text-[#111315]">
                Your bag is empty
              </h3>
              <p className="text-xs text-[#5C636A] mt-1 max-w-[240px]">
                Explore certified refurbished flagships with verified battery health and warranty protection.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigate({ page: 'shop' });
                }}
                className="mt-5 px-4 py-2.5 rounded-xl bg-[#111315] text-white text-xs font-medium hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                Browse Certified Tech
              </button>
            </div>
          ) : (
            cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-3 p-3.5 rounded-2xl bg-white border border-[#E2E4E0]"
              >
                <div className="w-20 h-20 rounded-xl bg-[#EFEFEA] overflow-hidden shrink-0">
                  <DeviceVisual
                    imageUrl={product.imageUrl}
                    alt={product.imageAlt}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-[#111315] truncate">
                        {product.name}
                      </h4>
                      <p className="text-[11px] text-[#5C636A]">
                        {product.storage} · {product.grade} · {product.batteryHealth}% Bat
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="text-[#848B92] hover:text-[#111315] p-1 cursor-pointer"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#E2E4E0] rounded-lg bg-[#F7F7F5]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, -1)}
                        className="w-7 h-7 flex items-center justify-center text-[#5C636A] hover:text-[#111315] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-mono-tech font-medium text-[#111315]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, 1)}
                        className="w-7 h-7 flex items-center justify-center text-[#5C636A] hover:text-[#111315] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold font-mono-tech text-[#111315]">
                      {formatPrice(product.priceInr * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !checkedOut && (
          <div className="p-5 bg-white border-t border-[#E2E4E0] space-y-3">
            <div className="flex items-center justify-between text-xs text-[#0F766E] bg-[#ECFDF5] px-3 py-2 rounded-lg">
              <span>Savings vs. New Retail</span>
              <span className="font-mono-tech font-semibold">
                -{formatPrice(totalSavingsInr)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#5C636A]">Estimated Subtotal</span>
              <span className="text-lg font-semibold font-mono-tech text-[#111315]">
                {formatPrice(cartSubtotalInr)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleDemoCheckout}
              className="w-full py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D645D] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Simulate Demo Checkout
            </button>
            <p className="text-[10px] text-center text-[#848B92]">
              Illustrative demo checkout — no payment or real order is created.
            </p>
          </div>
        )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
