import React, { useMemo } from "react";

const parsePrice = (price) => Number(String(price).replace(/[^0-9.]/g, "")) || 0;

const CartDrawer = ({ isOpen, items = [], onClose, onUpdateQty, onRemove }) => {
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + parsePrice(item.price) * item.qty, 0),
    [items]
  );

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[80] transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#0f0f0f] border-l border-white/10 z-[90] transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col text-white">
          <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-white/10">
            <h2 className="text-lg font-bold uppercase tracking-[0.12em]">Your Bag</h2>
            <button
              type="button"
              aria-label="Close cart"
              onClick={onClose}
              className="w-11 h-11 rounded-full border border-white/20 hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <i className="ri-close-line text-xl" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-white/60 px-6">
                <i className="ri-shopping-bag-3-line text-4xl mb-4" />
                <p className="uppercase tracking-[0.12em] text-sm">Your cart is empty</p>
                <p className="text-xs mt-2">Add a pair to see it here.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 sm:p-3.5"
                  >
                    <div className="flex gap-3">
                      <div className="w-20 h-20 sm:w-21 sm:h-21 rounded-xl bg-white/5 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 rotate-[-18deg]"
                          style={{ filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.4))" }}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm uppercase truncate">{item.name}</p>
                        <p className="text-xs text-white/60 mt-1">{item.price}</p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-2 py-1 min-h-11">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() => onUpdateQty(item.id, -1)}
                              className="w-8 h-8 rounded-full hover:bg-white/10 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            >
                              −
                            </button>
                            <span className="text-sm min-w-6 text-center">{item.qty}</span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="w-8 h-8 rounded-full hover:bg-white/10 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            aria-label={`Remove ${item.name} from cart`}
                            onClick={() => onRemove(item.id)}
                            className="text-xs min-h-10 px-3 rounded-full border border-white/15 text-white/70 hover:text-white hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-white/10 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/70">Subtotal</span>
              <span className="font-bold text-lg">${subtotal.toFixed(2)}</span>
            </div>

            <button
              type="button"
              disabled={items.length === 0}
              className="w-full min-h-12 py-3 rounded-full bg-white text-black font-bold uppercase tracking-[0.12em] text-xs disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Checkout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default CartDrawer;
