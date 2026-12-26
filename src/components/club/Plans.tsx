import type { Plan } from '../../domain/subscription';
import './plans.css';

interface Props {
  plans: readonly Plan[];
  value: string;
  onChange: (id: string) => void;
}

export default function Plans({ plans, value, onChange }: Props) {
  return (
    <fieldset>
      <legend class="mb-4 font-display text-3xl font-black italic">Elige tu plan</legend>
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {plans.map((plan) => (
          <div key={plan.id} class="plan">
            <input
              type="radio"
              id={`plan-${plan.id}`}
              name="plan"
              value={plan.id}
              checked={plan.id === value}
              onChange={() => onChange(plan.id)}
            />
            <label
              for={`plan-${plan.id}`}
              class="font-display text-3xl leading-none font-black italic"
            >
              {plan.name}
            </label>
            <p class="mt-2">{plan.tagline}</p>
            <ul class="mt-4 list-disc pl-5">
              {plan.benefits.map((benefit) => (
                <li key={benefit} class="py-0.5">
                  {benefit}
                </li>
              ))}
            </ul>
            {plan.popular && <p class="plan-popular">Popular</p>}
          </div>
        ))}
      </div>
    </fieldset>
  );
}
