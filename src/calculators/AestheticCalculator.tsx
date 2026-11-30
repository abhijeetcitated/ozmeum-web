import { useMemo, useState } from 'react';
import { CalcLayout, RangeField, ResultPanel, Segmented } from '../components/calculator/ui';
import { usd, usdRange } from '../lib/format';
import type { CalculatorProps } from './types';

type TreatmentId = 'relaxer' | 'filler' | 'laser' | 'hydrafacial';

interface Treatment {
  label: string;
  sub: string;
  low: number;
  high: number;
  per: string;
  qty: { label: string; unit: [string, string]; min: number; max: number; def: number; step?: number };
  visit: string;
}

/**
 * Sample US self-pay price ranges for a med spa menu, with no financing step.
 * The client's own price list replaces these before anything goes live.
 */
const TREATMENTS: Record<TreatmentId, Treatment> = {
  relaxer: {
    label: 'Wrinkle relaxer',
    sub: 'Botox®-type, priced per unit',
    low: 11,
    high: 15,
    per: 'unit',
    qty: { label: 'Units', unit: ['unit', 'units'], min: 10, max: 80, def: 30, step: 5 },
    visit: '15–30 min',
  },
  filler: {
    label: 'Dermal filler',
    sub: 'Lips, cheeks, lines',
    low: 650,
    high: 900,
    per: 'syringe',
    qty: { label: 'Syringes', unit: ['syringe', 'syringes'], min: 1, max: 4, def: 1 },
    visit: '30–60 min',
  },
  laser: {
    label: 'Laser hair removal',
    sub: 'One area, priced per session',
    low: 150,
    high: 350,
    per: 'session',
    qty: { label: 'Sessions', unit: ['session', 'sessions'], min: 1, max: 8, def: 6 },
    visit: '15–45 min',
  },
  hydrafacial: {
    label: 'HydraFacial®',
    sub: 'Cleanse, extract, hydrate',
    low: 175,
    high: 275,
    per: 'session',
    qty: { label: 'Sessions', unit: ['session', 'sessions'], min: 1, max: 6, def: 3 },
    visit: '30–60 min',
  },
};

export default function AestheticCalculator({ multiplier, ctaText, onQuote }: CalculatorProps) {
  const [tid, setTid] = useState<TreatmentId>('relaxer');
  const [qty, setQty] = useState(TREATMENTS.relaxer.qty.def);

  const t = TREATMENTS[tid];

  const changeTreatment = (id: TreatmentId) => {
    setTid(id);
    setQty(TREATMENTS[id].qty.def);
  };

  const r = useMemo(() => {
    const unitLow = t.low * multiplier;
    const unitHigh = t.high * multiplier;
    return { unitLow, unitHigh, low: unitLow * qty, high: unitHigh * qty };
  }, [t, qty, multiplier]);

  const estimate = usdRange(r.low, r.high, 10);
  const amount = `${qty} ${t.qty.unit[qty === 1 ? 0 : 1]}`;

  return (
    <CalcLayout
      inputs={
        <>
          <Segmented
            label="Treatment"
            columns={2}
            options={(Object.keys(TREATMENTS) as TreatmentId[]).map((k) => ({ value: k, label: TREATMENTS[k].label, sub: TREATMENTS[k].sub }))}
            value={tid}
            onChange={changeTreatment}
          />
          <RangeField
            label={t.qty.label}
            value={qty}
            min={t.qty.min}
            max={t.qty.max}
            step={t.qty.step ?? 1}
            onChange={setQty}
            format={(v) => `${v} ${t.qty.unit[v === 1 ? 0 : 1]}`}
          />
        </>
      }
      result={
        <ResultPanel
          eyebrow="Estimated treatment cost"
          primary={estimate}
          secondary={`${t.label} · ${amount}`}
          stats={[
            { label: `Price per ${t.per}`, value: `${usd(r.unitLow)} – ${usd(r.unitHigh)}` },
            { label: 'Typical visit', value: t.visit },
          ]}
          footnote="Estimates only. Your treatment plan and final price are confirmed at your consultation."
          ctaText={ctaText}
          onCta={() =>
            onQuote({
              estimate,
              details: [
                { label: 'Treatment', value: t.label },
                { label: t.qty.label, value: String(qty) },
              ],
            })
          }
        />
      }
    />
  );
}
