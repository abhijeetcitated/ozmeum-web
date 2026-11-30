/**
 * Web3Forms access key for the "Request staging" form.
 * Get a free key at https://web3forms.com (it is public by design — safe to commit).
 * Paste it below, or set VITE_WEB3FORMS_KEY in Cloudflare to override.
 * While this is still the placeholder, the form falls back to opening the visitor's email app.
 */
const WEB3FORMS_ACCESS_KEY = '7b4a0616-b8d6-4918-8693-4fd12bf7c3de';
const WEB3FORMS_PLACEHOLDER = 'PASTE_YOUR_KEY_HERE';

const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY || WEB3FORMS_ACCESS_KEY;

export const SITE = {
  name: 'Ozmeum',
  founder: 'Abhijeet Pratap Singh',
  /** Production origin — used in embed snippets shown to agencies. */
  url: 'https://ozmeum.com',
  price: 249,
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'abhijeet@ozmeum.com',
  web3formsKey,
  /** False while the key is still the placeholder — the form then uses the mailto fallback. */
  web3formsReady: Boolean(web3formsKey) && web3formsKey !== WEB3FORMS_PLACEHOLDER,
  /** Microsoft Clarity project ID. Empty = Clarity is not loaded at all. Marketing pages only. */
  clarityId: import.meta.env.VITE_CLARITY_ID || 'zlpwnai39k',
} as const;

/** Date shown on /privacy and /terms. Update it whenever either policy changes. */
export const POLICY_UPDATED = 'November 29, 2026';

/** Typical agency resale pricing used in the margin math. */
export const AGENCY_MATH = {
  setupCharge: 1200,
  monthlyRetainer: 99,
} as const;
