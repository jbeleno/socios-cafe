import { useStore } from '@nanostores/react';
import { useEffect, useState } from 'react';
import { cartItems, cartTotal, cartCount, cartOpen, updateQuantity, removeFromCart, clearCart } from '../stores/cart';

const BARRIOS_NEIVA = [
  'Centro', 'Altico', 'Canaima', 'Las Palmas', 'El Jardín',
  'Santa Isabel', 'Los Mártires', 'La Gaitana', 'El Limonar',
  'Eduardo Santos', 'Quirinal', 'La Toma', 'Otro'
];

export default function CartDrawer() {
  const items = useStore(cartItems);
  const total = useStore(cartTotal);
  const count = useStore(cartCount);
  const open = useStore(cartOpen);
  const [barrio, setBarrio] = useState('');

  useEffect(() => {
    const handler = () => cartOpen.set(!cartOpen.get());
    window.addEventListener('toggle-cart', handler);

    // Update badge
    const badge = document.getElementById('cart-badge');
    if (badge) {
      if (count > 0) {
        badge.classList.remove('hidden');
        badge.classList.add('flex');
        badge.textContent = count.toString();
      } else {
        badge.classList.add('hidden');
        badge.classList.remove('flex');
      }
    }

    return () => window.removeEventListener('toggle-cart', handler);
  }, [count]);

  const domicilio = barrio && barrio !== 'Otro' ? 3500 : barrio === 'Otro' ? 5000 : 0;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
        onClick={() => cartOpen.set(false)}
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full sm:max-w-md bg-cream shadow-2xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-sage-light/30">
          <h2 className="font-display font-bold text-xl text-brown-dark">Tu Pedido</h2>
          <button
            onClick={() => cartOpen.set(false)}
            className="p-2 rounded-xl hover:bg-sage-light/30 transition-colors"
          >
            <svg className="w-5 h-5 text-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-brown/50">
              <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <p className="font-display font-semibold">Tu carrito está vacío</p>
              <p className="text-sm mt-1">Agrega algo del catálogo</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.weight}-${item.grind}`}
                  className="flex gap-4 bg-cream-dark/50 rounded-2xl p-4"
                >
                  <div className="w-16 h-16 bg-sage-light/30 rounded-xl flex items-center justify-center text-2xl shrink-0">
                    {item.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-bold text-sm text-brown-dark truncate">{item.name}</h4>
                    <p className="text-xs text-brown/60">{item.weight} · {item.grind}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.weight, item.grind, item.quantity - 1)}
                          className="w-9 h-9 rounded-lg bg-sage-light/40 flex items-center justify-center text-brown hover:bg-sage-light transition-colors font-bold text-sm"
                        >
                          -
                        </button>
                        <span className="font-semibold text-sm w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.weight, item.grind, item.quantity + 1)}
                          className="w-9 h-9 rounded-lg bg-sage-light/40 flex items-center justify-center text-brown hover:bg-sage-light transition-colors font-bold text-sm"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-display font-bold text-brown-dark">
                        ${(item.price * item.quantity).toLocaleString('es-CO')}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id, item.weight, item.grind)}
                    className="self-start p-2 text-brown/40 hover:text-red-400 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer / Checkout */}
        {items.length > 0 && (
          <div className="border-t border-sage-light/30 p-6 space-y-4">
            {/* Barrio selector */}
            <div>
              <label className="block text-sm font-semibold text-brown mb-2">
                Barrio de entrega en Neiva
              </label>
              <select
                value={barrio}
                onChange={(e) => setBarrio(e.target.value)}
                className="w-full bg-cream-dark border border-sage-light/40 rounded-xl px-4 py-3 text-brown font-medium focus:outline-none focus:ring-2 focus:ring-sage appearance-none"
              >
                <option value="">Selecciona tu barrio...</option>
                {BARRIOS_NEIVA.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-brown/70">
                <span>Subtotal</span>
                <span>${total.toLocaleString('es-CO')}</span>
              </div>
              {barrio && (
                <div className="flex justify-between text-brown/70">
                  <span>Domicilio ({barrio})</span>
                  <span>${domicilio.toLocaleString('es-CO')}</span>
                </div>
              )}
              <div className="flex justify-between font-display font-bold text-lg text-brown-dark pt-2 border-t border-sage-light/30">
                <span>Total</span>
                <span>${(total + domicilio).toLocaleString('es-CO')}</span>
              </div>
            </div>

            {/* CTA */}
            <button className="w-full bg-sage hover:bg-sage-dark text-cream font-display font-bold py-4 rounded-2xl shadow-button hover:shadow-lg transition-all active:scale-[0.98] text-lg">
              ¡Lo quiero ya!
            </button>
            <button
              onClick={() => clearCart()}
              className="w-full text-brown/50 text-sm hover:text-brown transition-colors"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
