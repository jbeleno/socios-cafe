import { useStore } from '@nanostores/preact';
import { useState } from 'preact/hooks';
import type { Channel } from '../../domain/channel';
import { type Catalog, type Grind, GRINDS, grindName, sizeName } from '../../domain/coffee';
import { pesos } from '../../domain/money';
import { type DeliveryRates, subscriptionMessage } from '../../domain/order';
import {
  canOrder,
  deliveryPrice,
  FREQUENCIES,
  GRAMS,
  type Grams,
  type Plan,
} from '../../domain/subscription';
import { preferredGrind } from '../../stores/preferences';
import Choices from '../Choices';
import OrderForm from '../order/OrderForm';
import { useWriting } from '../order/useWriting';
import Written from '../order/Written';
import Plans from './Plans';

interface Props {
  plans: readonly [Plan, ...Plan[]];
  catalog: Catalog;
  rates: DeliveryRates;
  channel: Channel;
}

export default function SubscriptionBuilder({ plans, catalog, rates, channel }: Props) {
  const preferred = useStore(preferredGrind, { ssr: 'initial' });
  const [planId, setPlanId] = useState((plans.find((plan) => plan.popular) ?? plans[0]).id);
  const [coffeeId, setCoffeeId] = useState('');
  const [grams, setGrams] = useState<Grams>(500);
  const [grind, setGrind] = useState<Grind | null>(null);
  const [frequencyId, setFrequencyId] = useState<string>('monthly');
  const writing = useWriting(channel, 'Suscripción al Club');

  const plan = plans.find((p) => p.id === planId) ?? plans[0];
  const limitedPlan = plans.find((p) => p.limitedEditions)?.name;
  const available = catalog.filter((coffee) => canOrder(coffee, plan));
  const coffee = available.find((c) => c.id === coffeeId) ?? available[0];
  const frequency = FREQUENCIES.find((f) => f.id === frequencyId) ?? FREQUENCIES[0];

  if (!coffee) return <p class="text-lg">Ahora mismo no quedan cafés para el Club.</p>;

  const subscription = { plan, coffee, grams, grind: grind ?? preferred, frequency };
  const price = deliveryPrice(coffee, grams, plan);

  if (writing.message) {
    return (
      <Written
        message={writing.message}
        channel={channel}
        url={writing.url}
        onEdit={writing.edit}
      />
    );
  }

  return (
    <div class="grid grid-cols-1 items-start gap-x-16 gap-y-10 lg:grid-cols-[1fr_24rem]">
      <div class="grid grid-cols-1 gap-12">
        <Plans plans={plans} value={plan.id} onChange={setPlanId} />
        <div class="grid gap-7">
          <h2 class="text-3xl">Configura tu suscripción</h2>
          <Choices
            legend="¿Qué café?"
            showLegend
            wrap
            name="coffee"
            options={catalog.map((c) => ({
              value: c.id,
              label: (
                <>
                  {c.name}
                  {c.soldOut && <small class="block">Agotado</small>}
                  {!c.soldOut && !canOrder(c, plan) && (
                    <small class="block">Solo con {limitedPlan}</small>
                  )}
                </>
              ),
              disabled: !canOrder(c, plan),
            }))}
            value={coffee.id}
            onChange={setCoffeeId}
          />
          <Choices
            legend="¿Cuánto en cada entrega?"
            showLegend
            name="grams"
            options={GRAMS.map((value) => ({ value, label: sizeName(value) }))}
            value={grams}
            onChange={setGrams}
          />
          <Choices
            legend="¿En grano o molido?"
            showLegend
            name="grind"
            options={GRINDS.map((value) => ({ value, label: grindName(value) }))}
            value={subscription.grind}
            onChange={setGrind}
          />
          <Choices
            legend="¿Con qué frecuencia?"
            showLegend
            name="frequency"
            options={FREQUENCIES.map(({ id, name }) => ({ value: id, label: name }))}
            value={frequency.id}
            onChange={setFrequencyId}
          />
        </div>
        <section>
          <h2 class="mb-6 text-3xl">¿A dónde lo llevamos?</h2>
          <OrderForm
            id="club"
            rates={rates}
            customer={writing.customer}
            takeFocus={writing.corrected}
            onChange={writing.setCustomer}
            onSubmit={() => writing.write(subscriptionMessage(subscription, writing.customer))}
          />
        </section>
      </div>
      <div class="bg-cream-dark p-5 lg:sticky lg:top-24">
        <div class="slip" aria-live="polite">
          <p class="slip-row">
            {plan.name}
            <span>{plan.discount > 0 && `−${plan.discount} %`}</span>
          </p>
          <p class="slip-row">
            {coffee.name} <span>{sizeName(grams)}</span>
          </p>
          <p class="slip-row slip-total">
            {pesos(price)}{' '}
            <span class="font-body text-base font-semibold not-italic">cada {frequency.per}</span>
          </p>
        </div>
        <button type="submit" form="club" class="button mt-5 w-full">
          ¡Quiero ser Socio!
        </button>
        <p class="mt-3 text-sm">
          Escribimos la solicitud por ti. El domicilio se acuerda contigo. Aquí no se cobra nada.
        </p>
      </div>
    </div>
  );
}
