import { useState } from 'react';

const PLANS = [
  {
    id: 'recurrente',
    name: 'Socio Recurrente',
    emoji: '🤝',
    tagline: 'Para el que le gusta su café sin estrés',
    benefits: [
      'Precio congelado mientras seas socio',
      'Envío prioritario en Neiva',
      'Puedes pausar cuando quieras',
    ],
  },
  {
    id: 'adicto',
    name: 'Socio Adicto',
    emoji: '🔥',
    tagline: 'Para el que no puede vivir sin su tinto',
    benefits: [
      'Precio congelado mientras seas socio',
      'Envío prioritario en Neiva',
      'Regalo sorpresa en el mes 3',
      '10% de descuento siempre',
      'Acceso a ediciones limitadas',
    ],
    popular: true,
  },
];

const GRAMS = [250, 500, 750, 1000];
const FREQUENCIES = [
  { value: 'semanal', label: 'Cada semana' },
  { value: 'quincenal', label: 'Cada 15 días' },
  { value: 'mensual', label: 'Cada mes' },
];

// Precios de El Clásico en la tienda
const BAG_250 = 18000;
const BAG_500 = 32000;

export default function SubscriptionConfigurator() {
  const [selectedPlan, setSelectedPlan] = useState('adicto');
  const [grams, setGrams] = useState(500);
  const [frequency, setFrequency] = useState('mensual');

  const discount = selectedPlan === 'adicto' ? 0.9 : 1;
  const price = Math.round((Math.floor(grams / 500) * BAG_500 + ((grams % 500) / 250) * BAG_250) * discount);

  return (
    <div className="space-y-12">
      {/* Plan cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {PLANS.map((plan) => (
          <button
            key={plan.id}
            onClick={() => setSelectedPlan(plan.id)}
            className={`relative text-left p-6 rounded-3xl border-2 transition-all duration-300 ${
              selectedPlan === plan.id
                ? 'border-sage bg-white/80 shadow-card scale-[1.02]'
                : 'border-sage-light/30 bg-white/40 hover:border-sage-light hover:bg-white/60'
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 right-6 bg-sage text-cream text-xs font-display font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                Popular
              </span>
            )}
            <div className="text-4xl mb-3">{plan.emoji}</div>
            <h3 className="font-display font-bold text-xl text-brown-dark">{plan.name}</h3>
            <p className="text-brown/60 text-sm mt-1">{plan.tagline}</p>
            <ul className="mt-4 space-y-2">
              {plan.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-brown">
                  <svg className="w-5 h-5 text-sage shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  {b}
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      {/* Configurator */}
      <div className="bg-white/60 backdrop-blur-sm rounded-3xl border border-sage-light/20 p-8 shadow-soft">
        <h3 className="font-display font-bold text-xl text-brown-dark mb-6">Configura tu suscripción</h3>

        {/* Grams */}
        <div className="mb-8">
          <label className="block font-display font-semibold text-brown mb-3">
            ¿Cuántos gramos en cada entrega?
          </label>
          <div className="flex gap-3 flex-wrap">
            {GRAMS.map((g) => (
              <button
                key={g}
                onClick={() => setGrams(g)}
                className={`px-6 py-3 rounded-2xl font-display font-bold text-sm transition-all ${
                  grams === g
                    ? 'bg-sage text-cream shadow-button'
                    : 'bg-sage-light/20 text-brown hover:bg-sage-light/40'
                }`}
              >
                {g}g
              </button>
            ))}
          </div>
        </div>

        {/* Frequency */}
        <div className="mb-8">
          <label className="block font-display font-semibold text-brown mb-3">
            ¿Con qué frecuencia?
          </label>
          <div className="flex gap-3 flex-wrap">
            {FREQUENCIES.map((f) => (
              <button
                key={f.value}
                onClick={() => setFrequency(f.value)}
                className={`px-6 py-3 rounded-2xl font-display font-bold text-sm transition-all ${
                  frequency === f.value
                    ? 'bg-brown-soft/30 text-brown-dark border border-brown-soft/40'
                    : 'bg-cream-dark/50 text-brown/60 border border-transparent hover:bg-cream-dark'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-sage-light/10 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-brown/60 text-sm">
              {grams}g · {FREQUENCIES.find((f) => f.value === frequency)?.label} · {PLANS.find((p) => p.id === selectedPlan)?.name}
            </p>
            <p className="font-display font-bold text-3xl text-brown-dark mt-1">
              ${price.toLocaleString('es-CO')}
              <span className="text-base font-normal text-brown/50">
                /{frequency === 'semanal' ? 'semana' : frequency === 'quincenal' ? '15 días' : 'mes'}
              </span>
            </p>
            {selectedPlan === 'adicto' && (
              <p className="text-sage-dark text-sm font-semibold mt-1">Incluye 10% de descuento de Socio Adicto</p>
            )}
          </div>
          <button className="bg-sage hover:bg-sage-dark text-cream font-display font-bold py-4 px-8 rounded-2xl shadow-button hover:shadow-lg transition-all active:scale-[0.98] text-lg whitespace-nowrap">
            ¡Quiero ser Socio!
          </button>
        </div>
      </div>
    </div>
  );
}
