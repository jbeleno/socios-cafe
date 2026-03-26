import { useState } from 'react';
import { addToCart } from '../stores/cart';

interface Product {
  id: string;
  name: string;
  description: string;
  price250: number;
  price500: number;
  image: string;
  badge?: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const [weight, setWeight] = useState<'250g' | '500g'>('250g');
  const [grind, setGrind] = useState<'Grano' | 'Molienda Fina'>('Grano');
  const [added, setAdded] = useState(false);

  const price = weight === '250g' ? product.price250 : product.price500;

  function handleAdd() {
    addToCart({
      id: product.id,
      name: product.name,
      price,
      weight,
      grind,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="group bg-white/60 backdrop-blur-sm rounded-3xl border border-sage-light/20 overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1">
      {/* Image area */}
      <div className="relative bg-gradient-to-br from-sage-light/20 to-cream-dark aspect-square flex items-center justify-center p-4 sm:p-8">
        <span className="text-6xl sm:text-8xl group-hover:scale-110 transition-transform duration-500">{product.image}</span>
        {product.badge && (
          <span className="absolute top-4 left-4 bg-sage text-cream text-xs font-display font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {product.badge}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-5 space-y-4">
        <div>
          <h3 className="font-display font-bold text-lg text-brown-dark">{product.name}</h3>
          <p className="text-sm text-brown/60 mt-1 leading-relaxed">{product.description}</p>
        </div>

        {/* Weight toggle */}
        <div className="flex gap-2">
          {(['250g', '500g'] as const).map((w) => (
            <button
              key={w}
              onClick={() => setWeight(w)}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                weight === w
                  ? 'bg-sage text-cream shadow-button'
                  : 'bg-sage-light/20 text-brown hover:bg-sage-light/40'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        {/* Grind toggle */}
        <div className="flex gap-2">
          {(['Grano', 'Molienda Fina'] as const).map((g) => (
            <button
              key={g}
              onClick={() => setGrind(g)}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                grind === g
                  ? 'bg-brown-soft/30 text-brown-dark border border-brown-soft/40'
                  : 'bg-cream-dark/50 text-brown/60 border border-transparent hover:bg-cream-dark'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Price + Add */}
        <div className="flex items-center justify-between pt-2">
          <span className="font-display font-bold text-2xl text-brown-dark">
            ${price.toLocaleString('es-CO')}
          </span>
          <button
            onClick={handleAdd}
            className={`px-5 py-3.5 rounded-2xl font-display font-bold text-sm transition-all active:scale-95 ${
              added
                ? 'bg-sage-dark text-cream'
                : 'bg-sage text-cream hover:bg-sage-dark shadow-button hover:shadow-lg'
            }`}
          >
            {added ? '¡Agregado!' : 'Agregar'}
          </button>
        </div>
      </div>
    </div>
  );
}
