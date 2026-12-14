// src/lib/company-tiers.ts (import as "@/lib/company-tiers")
// Display order for alumni and review cards: higher-paying employers first, then lower.
// This is an editorial ranking by employer type (big tech and global product companies,
// global banks, Big 4 and IT services, Indian banks and startups, then smaller firms),
// not salary data. Move a company between tiers here and both /alumni and /reviews follow.
// Companies not listed fall to the last tier. Within a tier, a higher salary hike comes
// first; ties keep their original order.

const TIERS: string[][] = [
  // Tier 1: big tech, global product and retail companies, global banks
  [
    "Google", "LinkedIn", "Amazon", "Walmart Global Tech", "JPMorgan Chase", "Wells Fargo",
    "Standard Chartered", "HSBC", "Lowe's", "Dell", "PepsiCo", "Tesco", "IBM", "Avalara",
    "Acquia", "Myntra",
  ],
  // Tier 2: Big 4, consulting, IT services and analytics firms
  [
    "Deloitte", "PwC", "EY", "KPMG", "Capgemini", "TCS", "Cognizant", "Genpact", "Fractal",
    "Tiger Analytics", "Axtria", "EXL", "WNS", "NIQ", "Kantar", "Ipsos", "IQVIA", "Bridgei2i",
    "Publicis Global Delivery", "XL Dynamics", "Uniper", "Clinton Health Access Initiative",
    "Indecomm",
  ],
  // Tier 3: Indian banks, startups and mid-size firms
  ["Axis Bank", "Bandhan Bank", "CarDekho", "Unacademy", "Extramarks", "Zolvit", "Sundew", "LINC"],
];

// Other spellings used in the review data.
const ALIASES: Record<string, string> = {
  "tata consultancy services": "TCS",
  pwc: "PwC",
  jpmorganchase: "JPMorgan Chase",
  jpmc: "JPMorgan Chase",
  "wns global services": "WNS",
};

const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

const TIER_BY_KEY = new Map<string, number>();
TIERS.forEach((names, tier) => names.forEach((n) => TIER_BY_KEY.set(key(n), tier)));
Object.entries(ALIASES).forEach(([alias, canonical]) => {
  const tier = TIER_BY_KEY.get(key(canonical));
  if (tier !== undefined) TIER_BY_KEY.set(key(alias), tier);
});

export const companyTier = (company?: string): number =>
  (company ? TIER_BY_KEY.get(key(company.trim())) : undefined) ?? TIERS.length;

/** "400% Salary Hike" -> 400, "3× Salary Growth" -> 200, anything else -> 0. */
export const hikePercent = (label?: string): number => {
  if (!label) return 0;
  const pct = label.match(/(\d+(?:\.\d+)?)\s*%/);
  if (pct) return Number(pct[1]);
  const times = label.match(/(\d+(?:\.\d+)?)\s*[x×]/i);
  return times ? (Number(times[1]) - 1) * 100 : 0;
};

/** Stable sort: company tier first, then higher salary hike. Returns a new array. */
export function sortByEmployer<T>(items: readonly T[], company: (item: T) => string | undefined, hike: (item: T) => number = () => 0): T[] {
  return items
    .map((item, index) => ({ item, index, tier: companyTier(company(item)), hike: hike(item) }))
    .sort((a, b) => a.tier - b.tier || b.hike - a.hike || a.index - b.index)
    .map((x) => x.item);
}
