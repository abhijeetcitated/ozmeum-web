import type { CalculatorType, TreatmentMenu } from '../calculators/types';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TROJAN HORSE PROSPECT ENGINE
 *  Add one object below → instantly live at  /p/<slug>  and  /embed/<slug>
 *  Full guide: HOW_TO_ADD_PROSPECT.md
 *
 *  ⚠️  This file ships inside the public JS bundle. Never put passwords,
 *      private API keys, or anything confidential here.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export interface Prospect {
  /** URL id → /p/<slug>. lowercase-with-dashes only. */
  slug: string;
  /** The agency you are pitching (only shown in Agency View). */
  agencyName: string;
  /** The agency's end client — shown on the calculator itself. */
  clientName: string;
  /** Client domain, without https:// (e.g. "apexroofingdallas.com"). */
  clientWebsite: string;
  calculatorType: CalculatorType;
  /** Client brand color, #rrggbb. */
  primaryColor: string;
  /** Local price index vs US average. 1 = national avg, 1.15 = 15% pricier market. */
  cityMultiplier: number;
  /** The keyword this calculator page should rank for. Leave it out if you did not look one up. */
  targetKeyword?: string;
  /** Monthly US search volume for targetKeyword. Only a looked-up figure goes here; leave it out if you have none. */
  monthlySearches?: number;
  /** One-line observation about the client's competitors (Agency View only). Only what you saw on their sites. */
  competitorNote?: string;
  /** What you saw on the client's own site, with the date (Agency View only). Only what you saw. */
  siteNote?: string;
  /** medspa only. 'aesthetic' = a med spa menu (injectables, laser, facials) with no financing step. */
  treatmentMenu?: TreatmentMenu;

  // ── Optional ──────────────────────────────────────────────────────────────
  /** Button text on the calculator. Defaults to the industry default. */
  ctaText?: string;
  /** e.g. "Dallas, TX" — shown in the pitch copy. */
  city?: string;
  /** If set, real leads POST here (GHL / Zapier / Make / HubSpot webhook). Leave empty for demo mode. */
  webhookUrl?: string;
  /** True for a made-up business. The page is labelled "Sample" and shows no search or competitor figures. */
  sample?: boolean;
}

export const prospects: Prospect[] = [
  {
    // SAMPLE: a made-up business. No search volume or competitor claims on it.
    sample: true,
    slug: 'apex-roofing-dallas',
    agencyName: 'Sample agency',
    clientName: 'Apex Roofing Dallas',
    clientWebsite: 'apexroofingdallas.com',
    calculatorType: 'roofing',
    primaryColor: '#c2410c',
    cityMultiplier: 0.96,
    targetKeyword: 'roof replacement cost dallas',
    ctaText: 'Get my free roof inspection',
    city: 'Dallas, TX',
  },
  {
    // SAMPLE: a made-up business. No search volume or competitor claims on it.
    sample: true,
    slug: 'lumina-dental-austin',
    agencyName: 'Sample agency',
    clientName: 'Lumina Dental Austin',
    clientWebsite: 'luminadentalaustin.com',
    calculatorType: 'medspa',
    primaryColor: '#0e7490',
    cityMultiplier: 1.06,
    targetKeyword: 'dental implants cost austin',
    ctaText: 'Check my monthly payment',
    city: 'Austin, TX',
  },

  // Batch 1 (30 Nov 2026). Real businesses. Colours were read from each site in a browser on that day.
  // No search volume and no competitor note: none was looked up. cityMultiplier 1 = no local price basis.
  {
    slug: 'rock-solid-roofing-bend',
    agencyName: 'Caston',
    clientName: 'Rock Solid Roofing',
    clientWebsite: 'rocksolidroofing.us',
    calculatorType: 'roofing',
    primaryColor: '#bf0600',
    cityMultiplier: 1,
    city: 'Bend, OR',
    siteNote: 'We opened 12 pages of rocksolidroofing.us on 30 Nov 2026 and found no price calculator.',
  },
  {
    slug: 'deo-kitchen-bath-hoboken',
    agencyName: 'KayBee Web Design',
    clientName: 'DEO Kitchen & Bath',
    clientWebsite: 'deokitchenandbath.com',
    calculatorType: 'remodel',
    primaryColor: '#000000',
    cityMultiplier: 1,
    ctaText: 'Book my free consultation',
    city: 'Hoboken, NJ',
    siteNote: 'We opened 44 pages of deokitchenandbath.com on 30 Nov 2026 and found no price calculator.',
  },
  {
    slug: 'one-magnificent-med-spa',
    agencyName: 'Olive Street Design',
    clientName: 'One Magnificent Med Spa',
    clientWebsite: 'www.onemagnificentmedspa.com',
    calculatorType: 'medspa',
    treatmentMenu: 'aesthetic',
    primaryColor: '#bf9664',
    cityMultiplier: 1,
    ctaText: 'Request my appointment',
    city: 'Wilmette, IL',
    siteNote: 'We opened 28 pages of onemagnificentmedspa.com on 30 Nov 2026 and found no price calculator.',
  },
  {
    slug: 'ed-moran-roofing-toledo',
    agencyName: 'Perfect Media Studio',
    clientName: 'Ed Moran Roofing',
    clientWebsite: 'edmoranroofing.com',
    calculatorType: 'roofing',
    primaryColor: '#aba69b',
    cityMultiplier: 1,
    ctaText: 'Get my free estimate',
    city: 'Toledo, OH',
    siteNote: 'We opened 25 pages of edmoranroofing.com on 30 Nov 2026 and found no price calculator.',
  },
  {
    slug: 'serenity-medaesthetics',
    agencyName: 'Vibrandt Websites',
    clientName: 'Serenity MedAesthetics',
    clientWebsite: 'serenitymedaesthetics.com',
    calculatorType: 'medspa',
    treatmentMenu: 'aesthetic',
    primaryColor: '#207cfe',
    cityMultiplier: 1,
    ctaText: 'Book my consultation',
    city: 'Youngsville, LA',
    siteNote: 'We opened 50 pages of serenitymedaesthetics.com on 30 Nov 2026 and found no price calculator.',
  },

  // Batch 2 (1 Dec 2026). Real businesses. Colours were read from each site in a browser on that day.
  // No search volume and no competitor note: none was looked up. cityMultiplier 1 = no local price basis.
  {
    slug: 'cb-solar-des-moines',
    agencyName: 'ScreenTrend',
    clientName: 'CB Solar Inc',
    clientWebsite: 'cbsolarinc.com',
    calculatorType: 'solar',
    primaryColor: '#b71d05',
    cityMultiplier: 1,
    ctaText: 'Get my free quote',
    city: 'Des Moines, IA',
    siteNote: 'We opened 13 pages of cbsolarinc.com on 1 Dec 2026 and found no price or savings calculator.',
  },
  {
    slug: 'nueces-renovations-corpus-christi',
    agencyName: 'Zonkel Media',
    clientName: 'Nueces Renovations',
    clientWebsite: 'nuecesrenovations.com',
    calculatorType: 'remodel',
    primaryColor: '#2c2827',
    cityMultiplier: 1,
    ctaText: 'Get my free estimate',
    city: 'Corpus Christi, TX',
    siteNote: 'We opened 32 pages of nuecesrenovations.com on 1 Dec 2026 and found no price calculator.',
  },
  {
    slug: 'hart-roofing-lansing',
    agencyName: 'nimblefish',
    clientName: 'Hart Roofing',
    clientWebsite: 'hartroofingmi.com',
    calculatorType: 'roofing',
    primaryColor: '#b86b39',
    cityMultiplier: 1,
    ctaText: 'Get my free estimate',
    city: 'Lansing, MI',
    siteNote: 'We opened 7 pages of hartroofingmi.com on 1 Dec 2026 and found no price calculator.',
  },
  {
    slug: 'lily-lane-aesthetics-houston',
    agencyName: 'Webbify Studio',
    clientName: 'Lily Lane Aesthetics',
    clientWebsite: 'lilylaneaesthetics.com',
    calculatorType: 'medspa',
    treatmentMenu: 'aesthetic',
    primaryColor: '#9e8f75',
    cityMultiplier: 1,
    ctaText: 'Book my consultation',
    city: 'Houston, TX',
    siteNote: 'We opened 45 pages of lilylaneaesthetics.com on 1 Dec 2026 and found no price calculator.',
  },
  {
    slug: 'cigna-roofing-long-island',
    agencyName: 'Shissou Creative',
    clientName: 'Cigna Roofing & Construction',
    clientWebsite: 'cignaroofing.com',
    calculatorType: 'roofing',
    primaryColor: '#b91c1c',
    cityMultiplier: 1,
    ctaText: 'Request my free inspection',
    city: 'Long Island, NY',
    siteNote: 'We opened 40 pages of cignaroofing.com on 1 Dec 2026 and found no price calculator.',
  },
];

export function getProspect(slug: string | undefined): Prospect | undefined {
  if (!slug) return undefined;
  return prospects.find((p) => p.slug === slug.toLowerCase());
}
