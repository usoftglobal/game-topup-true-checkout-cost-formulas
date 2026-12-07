/**
 * Game Top-Up & Digital Gift Card True Checkout Cost Formulas
 *
 * Zero-dependency TypeScript calculators for true out-of-pocket checkout totals
 * across payment rails (Card, PayPal, Apple Pay, Razer Gold), net savings vs.
 * official MSRP, first-time 2x bonus unit rates, and strict UID-only safety audits.
 *
 * Maintained alongside https://topupchart.com/methodology
 * Dataset snapshot: 2026-12-06
 */

export type PaymentMethodId = "card" | "paypal" | "apple-pay" | "razer-gold";

export type SafetyTier =
  | "official-store"
  | "official-partner"
  | "verified-uid"
  | "marketplace";

export type DeliveryMethod =
  | "Official Store Direct"
  | "UID Direct Top-Up"
  | "Official Gift Code"
  | "Authorized Pin"
  | "Marketplace Key";

export type GameCategory =
  | "gacha-rpg"
  | "battle-royale-fps"
  | "moba-sandbox"
  | "gift-card";

export type RegionCode = "us" | "gb" | "eu" | "ca" | "au" | "sg" | "jp";

export interface PaymentFeeSchedule {
  percent: number;
  fixedUsd: number;
  supported: boolean;
  note?: string;
}

export interface TopUpPlatformProfile {
  slug: string;
  name: string;
  shortName: string;
  safetyTier: SafetyTier;
  safetyLabel: string;
  isOfficialBenchmark: boolean;
  methodSummary: string;
  uidOnlyGuaranteed: boolean;
  requiresAccountLogin: false;
  typicalDiscountRange: string;
  deliverySpeed: string;
  razerSilverRebatePct?: number;
  checkoutFees: Record<PaymentMethodId, PaymentFeeSchedule>;
  supportedRegions: RegionCode[];
}

export interface PlatformOffer {
  platformSlug: string;
  listedPriceUsd: number;
  bonusUnits?: number;
  deliveryMethod: DeliveryMethod;
  deliveryMinutes: string;
  inStock: boolean;
}

export interface GamePack {
  id: string;
  label: string;
  currencyUnits: number;
  standardBonusUnits: number;
  firstTimeDoubleEligible: boolean;
  officialPriceUsd: number;
  isPass?: boolean;
  offers: PlatformOffer[];
}

export interface GameCatalogEntry {
  slug: string;
  name: string;
  shortName: string;
  publisher: string;
  category: GameCategory;
  isGiftCard: boolean;
  currencyName: string;
  unitBasis: number;
  unitLabel: string;
  uidRequired: boolean;
  supportsFirstTimeDouble: boolean;
  packs: GamePack[];
}

export interface StandaloneCheckoutInput {
  listedPriceUsd: number;
  officialPriceUsd: number;
  feeSchedule: PaymentFeeSchedule;
  currencyUnits: number;
  standardBonusUnits?: number;
  extraBonusUnits?: number;
  firstTimeDoubleEligible?: boolean;
  firstTimeDouble?: boolean;
  unitBasis?: number;
  razerSilverRebatePct?: number;
  isOfficialBenchmark?: boolean;
}

export interface StandaloneCheckoutResult {
  listedPriceUsd: number;
  feePercent: number;
  feeFixedUsd: number;
  checkoutFeeUsd: number;
  trueTotalUsd: number;
  effectiveUnits: number;
  unitBasis: number;
  effectiveCostPerBasisUsd: number;
  effectiveCostPer100UnitsUsd: number;
  officialBenchmarkUsd: number;
  advertisedDiscountPct: number;
  savedVsOfficialUsd: number;
  savedVsOfficialPct: number;
  razerSilverValueUsd: number;
  netAfterRebateUsd: number;
  exceedsOfficial: boolean;
}

export interface ComputedOfferRow {
  platform: TopUpPlatformProfile;
  offer: PlatformOffer;
  supportedForPayment: boolean;
  paymentNote?: string;
  listedPriceUsd: number;
  feePercent: number;
  feeFixedUsd: number;
  checkoutFeeUsd: number;
  trueTotalUsd: number;
  effectiveUnits: number;
  effectiveCostPerBasis: number;
  effectiveCostPer100Units: number;
  officialBenchmarkUsd: number;
  savedVsOfficialUsd: number;
  savedVsOfficialPct: number;
  razerSilverValueUsd: number;
  exceedsOfficial: boolean;
}

export interface PaymentRailComparisonRow {
  paymentMethod: PaymentMethodId;
  paymentLabel: string;
  supported: boolean;
  feePercent: number;
  feeFixedUsd: number;
  checkoutFeeUsd: number;
  trueTotalUsd: number;
  savedVsOfficialUsd: number;
  savedVsOfficialPct: number;
  razerSilverValueUsd: number;
  exceedsOfficial: boolean;
  note?: string;
}

export interface UidSafetyAuditInput {
  deliveryMethod: string;
  playerUid?: string;
  requestsAccountPassword?: boolean;
  requestsEmailLoginCredentials?: boolean;
  requestsTwoFactorCode?: boolean;
  requestsSessionCookieOrToken?: boolean;
  usesSharedAccountOrVpnRegionBypass?: boolean;
  platformSlug?: string;
}

export interface UidSafetyAuditResult {
  compliant: boolean;
  riskLevel: "safe" | "caution" | "critical";
  safetyScore: number;
  violations: string[];
  warnings: string[];
}

export const DATASET_SNAPSHOT_DATE = "2026-12-06";

export const PAYMENT_METHODS: readonly {
  id: PaymentMethodId;
  label: string;
  shortLabel: string;
  helper: string;
}[] = [
  {
    id: "card",
    label: "Credit / Debit Card",
    shortLabel: "Card",
    helper: "Visa / Mastercard",
  },
  {
    id: "paypal",
    label: "PayPal",
    shortLabel: "PayPal",
    helper: "Higher gateway fee on some stores",
  },
  {
    id: "apple-pay",
    label: "Apple Pay",
    shortLabel: "Apple Pay",
    helper: "Matches card fee tier where supported",
  },
  {
    id: "razer-gold",
    label: "Razer Gold",
    shortLabel: "Razer Gold",
    helper: "0% fee + Razer Silver points",
  },
];

export const APPROVED_ZERO_LOGIN_DELIVERY_METHODS: readonly DeliveryMethod[] = [
  "Official Store Direct",
  "UID Direct Top-Up",
  "Official Gift Code",
  "Authorized Pin",
  "Marketplace Key",
];

export const TOPUP_PLATFORMS: readonly TopUpPlatformProfile[] = [
  {
    "slug": "official-store",
    "name": "Official Store",
    "shortName": "Official",
    "safetyTier": "official-store",
    "safetyLabel": "Official Store Benchmark",
    "isOfficialBenchmark": true,
    "methodSummary": "Direct in-game or publisher storefront checkout (0% third-party risk)",
    "uidOnlyGuaranteed": true,
    "requiresAccountLogin": false,
    "typicalDiscountRange": "0% (MSRP Benchmark)",
    "deliverySpeed": "Instant",
    "checkoutFees": {
      "card": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "Standard MSRP checkout; sales tax varies by state"
      },
      "paypal": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "Supported on publisher web portals & console stores"
      },
      "apple-pay": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "iOS App Store & web checkout"
      },
      "razer-gold": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": false,
        "note": "Use Razer Gold portal directly"
      }
    },
    "supportedRegions": [
      "us",
      "gb",
      "eu",
      "ca",
      "au",
      "sg",
      "jp"
    ]
  },
  {
    "slug": "lootbar",
    "name": "LootBar",
    "shortName": "LootBar",
    "safetyTier": "verified-uid",
    "safetyLabel": "Verified UID-Only",
    "isOfficialBenchmark": false,
    "methodSummary": "UID + Server direct recharge (no password required for listed games)",
    "uidOnlyGuaranteed": true,
    "requiresAccountLogin": false,
    "typicalDiscountRange": "12%–18% off official USD",
    "deliverySpeed": "1–5 minutes",
    "checkoutFees": {
      "card": {
        "percent": 2.5,
        "fixedUsd": 0.3,
        "supported": true,
        "note": "Typical Visa/Mastercard processing fee (~2.5% + $0.30)"
      },
      "paypal": {
        "percent": 3.2,
        "fixedUsd": 0.35,
        "supported": true,
        "note": "PayPal gateway surcharge slightly higher than card"
      },
      "apple-pay": {
        "percent": 2.5,
        "fixedUsd": 0.3,
        "supported": true,
        "note": "Available on iOS/Safari checkout"
      },
      "razer-gold": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": false,
        "note": "Not accepted directly on LootBar"
      }
    },
    "supportedRegions": [
      "us",
      "gb",
      "eu",
      "ca",
      "au",
      "sg",
      "jp"
    ]
  },
  {
    "slug": "ldshop",
    "name": "LDShop",
    "shortName": "LDShop",
    "safetyTier": "verified-uid",
    "safetyLabel": "Verified UID-Only",
    "isOfficialBenchmark": false,
    "methodSummary": "UID + Server direct recharge (LDPlayer ecosystem)",
    "uidOnlyGuaranteed": true,
    "requiresAccountLogin": false,
    "typicalDiscountRange": "11%–17% off official USD",
    "deliverySpeed": "2–8 minutes",
    "checkoutFees": {
      "card": {
        "percent": 2.2,
        "fixedUsd": 0.25,
        "supported": true,
        "note": "Slightly lower card fee (~2.2% + $0.25) than LootBar"
      },
      "paypal": {
        "percent": 2.9,
        "fixedUsd": 0.3,
        "supported": true,
        "note": "PayPal supported across major USD/EUR regions"
      },
      "apple-pay": {
        "percent": 2.2,
        "fixedUsd": 0.25,
        "supported": true,
        "note": "Supported on compatible Apple devices"
      },
      "razer-gold": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": false,
        "note": "Not supported"
      }
    },
    "supportedRegions": [
      "us",
      "gb",
      "eu",
      "ca",
      "au",
      "sg",
      "jp"
    ]
  },
  {
    "slug": "codashop",
    "name": "Codashop",
    "shortName": "Codashop",
    "safetyTier": "official-partner",
    "safetyLabel": "Official Partner",
    "isOfficialBenchmark": false,
    "methodSummary": "Official publisher-authorized UID direct top-up",
    "uidOnlyGuaranteed": true,
    "requiresAccountLogin": false,
    "typicalDiscountRange": "0%–5% promo / MSRP",
    "deliverySpeed": "Instant (< 30 seconds)",
    "checkoutFees": {
      "card": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "0% extra checkout fee on standard US card payments"
      },
      "paypal": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "0% extra checkout fee on PayPal in supported regions"
      },
      "apple-pay": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "0% surcharge where available"
      },
      "razer-gold": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": false,
        "note": "Use Razer Gold directly"
      }
    },
    "supportedRegions": [
      "us",
      "gb",
      "eu",
      "ca",
      "au",
      "sg",
      "jp"
    ]
  },
  {
    "slug": "seagm",
    "name": "SEAGM",
    "shortName": "SEAGM",
    "safetyTier": "official-partner",
    "safetyLabel": "Official Partner",
    "isOfficialBenchmark": false,
    "methodSummary": "Authorized digital PIN codes & UID direct top-ups",
    "uidOnlyGuaranteed": true,
    "requiresAccountLogin": false,
    "typicalDiscountRange": "3%–10% off official USD",
    "deliverySpeed": "Instant – 5 minutes",
    "checkoutFees": {
      "card": {
        "percent": 1.8,
        "fixedUsd": 0.2,
        "supported": true,
        "note": "Competitive ~1.8% + $0.20 card processing fee"
      },
      "paypal": {
        "percent": 2.5,
        "fixedUsd": 0.3,
        "supported": true,
        "note": "PayPal fee ~2.5% + $0.30"
      },
      "apple-pay": {
        "percent": 1.8,
        "fixedUsd": 0.2,
        "supported": true,
        "note": "Supported via Stripe/Adyen checkout"
      },
      "razer-gold": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": false,
        "note": "SEAGM Credits or card/PayPal used instead"
      }
    },
    "supportedRegions": [
      "us",
      "gb",
      "eu",
      "ca",
      "au",
      "sg",
      "jp"
    ]
  },
  {
    "slug": "razer-gold",
    "name": "Razer Gold",
    "shortName": "Razer Gold",
    "safetyTier": "official-partner",
    "safetyLabel": "Official Partner",
    "isOfficialBenchmark": false,
    "methodSummary": "Official partner direct UID recharge & digital PINs via Razer Gold wallet",
    "uidOnlyGuaranteed": true,
    "requiresAccountLogin": false,
    "typicalDiscountRange": "0%–3% direct + ~3%–5% Razer Silver rebate",
    "deliverySpeed": "Instant",
    "razerSilverRebatePct": 3.5,
    "checkoutFees": {
      "card": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "0% fee loading Razer Gold USD wallet by card"
      },
      "paypal": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "0% fee via PayPal in US store"
      },
      "apple-pay": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": false,
        "note": "Use card, PayPal, or Razer Gold PIN"
      },
      "razer-gold": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "0% fee + earns ~3%–5% value in Razer Silver points"
      }
    },
    "supportedRegions": [
      "us",
      "gb",
      "eu",
      "ca",
      "au",
      "sg",
      "jp"
    ]
  },
  {
    "slug": "midasbuy",
    "name": "Midasbuy",
    "shortName": "Midasbuy",
    "safetyTier": "official-partner",
    "safetyLabel": "Official Partner",
    "isOfficialBenchmark": false,
    "methodSummary": "Official Tencent / Level Infinite UID direct recharge with bonus currency tiers",
    "uidOnlyGuaranteed": true,
    "requiresAccountLogin": false,
    "typicalDiscountRange": "0%–4% + extra bonus currency per pack",
    "deliverySpeed": "Instant",
    "checkoutFees": {
      "card": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "0% platform fee on direct US card checkout"
      },
      "paypal": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "0% platform fee on PayPal"
      },
      "apple-pay": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "Supported on iOS Safari"
      },
      "razer-gold": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": true,
        "note": "Direct Razer Gold wallet integration"
      }
    },
    "supportedRegions": [
      "us",
      "gb",
      "eu",
      "ca",
      "au",
      "sg",
      "jp"
    ]
  },
  {
    "slug": "eneba",
    "name": "Eneba",
    "shortName": "Eneba",
    "safetyTier": "marketplace",
    "safetyLabel": "Marketplace — Check Seller",
    "isOfficialBenchmark": false,
    "methodSummary": "Peer-to-peer marketplace digital gift card key (instant code reveal)",
    "uidOnlyGuaranteed": true,
    "requiresAccountLogin": false,
    "typicalDiscountRange": "4%–12% listed (1%–7% net after fee)",
    "deliverySpeed": "Instant code delivery",
    "checkoutFees": {
      "card": {
        "percent": 4.9,
        "fixedUsd": 0.45,
        "supported": true,
        "note": "Service + payment fee (~4.9% + $0.45) added at final checkout"
      },
      "paypal": {
        "percent": 5.8,
        "fixedUsd": 0.5,
        "supported": true,
        "note": "PayPal carries higher service fee (~5.8% + $0.50)"
      },
      "apple-pay": {
        "percent": 4.9,
        "fixedUsd": 0.45,
        "supported": true,
        "note": "Matches card service fee tier"
      },
      "razer-gold": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": false,
        "note": "Not supported"
      }
    },
    "supportedRegions": [
      "us",
      "gb",
      "eu",
      "ca",
      "au"
    ]
  },
  {
    "slug": "g2a",
    "name": "G2A",
    "shortName": "G2A",
    "safetyTier": "marketplace",
    "safetyLabel": "Marketplace — Check Seller",
    "isOfficialBenchmark": false,
    "methodSummary": "Peer-to-peer marketplace digital gift card key (watch seller ratings)",
    "uidOnlyGuaranteed": true,
    "requiresAccountLogin": false,
    "typicalDiscountRange": "3%–10% listed (0%–5% net after fee)",
    "deliverySpeed": "Instant code delivery",
    "checkoutFees": {
      "card": {
        "percent": 5.5,
        "fixedUsd": 0.55,
        "supported": true,
        "note": "Payment fee (~5.5% + $0.55) without G2A Plus subscription"
      },
      "paypal": {
        "percent": 6.4,
        "fixedUsd": 0.6,
        "supported": true,
        "note": "PayPal fee (~6.4% + $0.60) is the steepest in our audit"
      },
      "apple-pay": {
        "percent": 5.5,
        "fixedUsd": 0.55,
        "supported": true,
        "note": "Standard card-tier marketplace fee"
      },
      "razer-gold": {
        "percent": 0,
        "fixedUsd": 0,
        "supported": false,
        "note": "Not supported"
      }
    },
    "supportedRegions": [
      "us",
      "gb",
      "eu",
      "ca",
      "au"
    ]
  }
];

export const BENCHMARK_GAMES: readonly GameCatalogEntry[] = [
  {
    "slug": "genshin-impact",
    "name": "Genshin Impact",
    "shortName": "Genshin Impact",
    "publisher": "HoYoverse",
    "category": "gacha-rpg",
    "isGiftCard": false,
    "currencyName": "Genesis Crystals",
    "unitBasis": 100,
    "unitLabel": "100 Crystals",
    "uidRequired": true,
    "supportsFirstTimeDouble": true,
    "packs": [
      {
        "id": "60",
        "label": "60 Genesis Crystals",
        "currencyUnits": 60,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 0.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 0.87,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 0.87,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 0.95,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "300",
        "label": "300 + 30 Genesis Crystals",
        "currencyUnits": 300,
        "standardBonusUnits": 30,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.37,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "980",
        "label": "980 + 110 Genesis Crystals",
        "currencyUnits": 980,
        "standardBonusUnits": 110,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 14.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 12.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 12.82,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 14.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "1980",
        "label": "1,980 + 260 Genesis Crystals",
        "currencyUnits": 1980,
        "standardBonusUnits": 260,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 29.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 25.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 25.64,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 28.04,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "3280",
        "label": "3,280 + 600 Genesis Crystals",
        "currencyUnits": 3280,
        "standardBonusUnits": 600,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 41.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.09,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "6480",
        "label": "6,480 + 1,600 Genesis Crystals",
        "currencyUnits": 6480,
        "standardBonusUnits": 1600,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 83.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 84.19,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 93.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "monthly-pass",
        "label": "Blessing of the Welkin Moon",
        "currencyUnits": 3000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "isPass": true,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.37,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "honkai-star-rail",
    "name": "Honkai: Star Rail",
    "shortName": "Honkai: Star Rail",
    "publisher": "HoYoverse",
    "category": "gacha-rpg",
    "isGiftCard": false,
    "currencyName": "Oneiric Shards",
    "unitBasis": 100,
    "unitLabel": "100 Shards",
    "uidRequired": true,
    "supportsFirstTimeDouble": true,
    "packs": [
      {
        "id": "60",
        "label": "60 Oneiric Shards",
        "currencyUnits": 60,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 0.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 0.87,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 0.86,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 0.95,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "300",
        "label": "300 + 30 Oneiric Shards",
        "currencyUnits": 300,
        "standardBonusUnits": 30,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.35,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "980",
        "label": "980 + 110 Oneiric Shards",
        "currencyUnits": 980,
        "standardBonusUnits": 110,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 14.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 12.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 12.77,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 14.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "1980",
        "label": "1,980 + 260 Oneiric Shards",
        "currencyUnits": 1980,
        "standardBonusUnits": 260,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 29.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 25.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 25.55,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 28.04,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "3280",
        "label": "3,280 + 600 Oneiric Shards",
        "currencyUnits": 3280,
        "standardBonusUnits": 600,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 41.59,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 41.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "6480",
        "label": "6,480 + 1,600 Oneiric Shards",
        "currencyUnits": 6480,
        "standardBonusUnits": 1600,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 83.19,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 83.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 93.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "monthly-pass",
        "label": "Express Supply Pass",
        "currencyUnits": 3000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "isPass": true,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.35,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "wuthering-waves",
    "name": "Wuthering Waves",
    "shortName": "Wuthering Waves",
    "publisher": "Kuro Games",
    "category": "gacha-rpg",
    "isGiftCard": false,
    "currencyName": "Lunites",
    "unitBasis": 100,
    "unitLabel": "100 Lunites",
    "uidRequired": true,
    "supportsFirstTimeDouble": true,
    "packs": [
      {
        "id": "60",
        "label": "60 Lunites",
        "currencyUnits": 60,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 0.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 0.86,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 0.86,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 0.95,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "300",
        "label": "300 + 30 Lunites",
        "currencyUnits": 300,
        "standardBonusUnits": 30,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.34,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.32,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.77,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "980",
        "label": "980 + 110 Lunites",
        "currencyUnits": 980,
        "standardBonusUnits": 110,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 14.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 12.67,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 12.59,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 14.32,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "1980",
        "label": "1,980 + 260 Lunites",
        "currencyUnits": 1980,
        "standardBonusUnits": 260,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 29.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 25.34,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 25.19,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 27.89,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "3280",
        "label": "3,280 + 600 Lunites",
        "currencyUnits": 3280,
        "standardBonusUnits": 600,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 41.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 41.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "6480",
        "label": "6,480 + 1,600 Lunites",
        "currencyUnits": 6480,
        "standardBonusUnits": 1600,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 82.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 82.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "monthly-pass",
        "label": "Lunite Subscription",
        "currencyUnits": 3000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "isPass": true,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.34,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.32,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.77,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "zenless-zone-zero",
    "name": "Zenless Zone Zero",
    "shortName": "Zenless Zone Zero",
    "publisher": "HoYoverse",
    "category": "gacha-rpg",
    "isGiftCard": false,
    "currencyName": "Monochromes",
    "unitBasis": 100,
    "unitLabel": "100 Monochromes",
    "uidRequired": true,
    "supportsFirstTimeDouble": true,
    "packs": [
      {
        "id": "60",
        "label": "60 Monochromes",
        "currencyUnits": 60,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 0.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 0.87,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 0.87,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 0.95,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "300",
        "label": "300 + 30 Monochromes",
        "currencyUnits": 300,
        "standardBonusUnits": 30,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.37,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "980",
        "label": "980 + 110 Monochromes",
        "currencyUnits": 980,
        "standardBonusUnits": 110,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 14.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 12.77,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 12.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 14.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 14.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "1980",
        "label": "1,980 + 260 Monochromes",
        "currencyUnits": 1980,
        "standardBonusUnits": 260,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 29.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 25.55,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 25.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 28.04,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "3280",
        "label": "3,280 + 600 Monochromes",
        "currencyUnits": 3280,
        "standardBonusUnits": 600,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 41.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.09,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "6480",
        "label": "6,480 + 1,600 Monochromes",
        "currencyUnits": 6480,
        "standardBonusUnits": 1600,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 83.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 84.19,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 93.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "monthly-pass",
        "label": "Inter-Knot Membership",
        "currencyUnits": 3000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "isPass": true,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.37,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "fortnite",
    "name": "Fortnite",
    "shortName": "Fortnite V-Bucks",
    "publisher": "Epic Games",
    "category": "battle-royale-fps",
    "isGiftCard": true,
    "currencyName": "V-Bucks",
    "unitBasis": 1000,
    "unitLabel": "1,000 V-Bucks",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "1000-vbucks",
        "label": "1,000 V-Bucks Card",
        "currencyUnits": 1000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 8.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 8.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 8.59,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 8.69,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 8.79,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2800-vbucks",
        "label": "2,800 V-Bucks Card",
        "currencyUnits": 2800,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 22.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 22.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 20.99,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 21.35,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 21.85,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "5000-vbucks",
        "label": "5,000 V-Bucks Card",
        "currencyUnits": 5000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 36.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 36.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 33.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 34.15,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 34.79,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "13500-vbucks",
        "label": "13,500 V-Bucks Card",
        "currencyUnits": 13500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 89.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 89.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 79.95,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 81.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 83.25,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "roblox",
    "name": "Roblox",
    "shortName": "Roblox Robux",
    "publisher": "Roblox Corporation",
    "category": "moba-sandbox",
    "isGiftCard": true,
    "currencyName": "Robux",
    "unitBasis": 1000,
    "unitLabel": "1,000 Robux",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "roblox-10",
        "label": "$10 Gift Card (~1,000 Web Robux)",
        "currencyUnits": 1000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 10,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 10,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.75,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 10,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 9.65,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 9.79,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "roblox-25",
        "label": "$25 Gift Card (~2,500 Web Robux)",
        "currencyUnits": 2500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 25,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 25,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 23.85,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 25,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 23.15,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 23.6,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "roblox-50",
        "label": "$50 Gift Card (~5,250 Web Robux)",
        "currencyUnits": 5250,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 50,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.95,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 45.4,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 46.4,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "roblox-100",
        "label": "$100 Gift Card (~11,000 Web Robux)",
        "currencyUnits": 11000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 100,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 100,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.9,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 100,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 89.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 91.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "valorant",
    "name": "Valorant",
    "shortName": "Valorant VP",
    "publisher": "Riot Games",
    "category": "battle-royale-fps",
    "isGiftCard": false,
    "currencyName": "VP",
    "unitBasis": 1000,
    "unitLabel": "1,000 VP",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "475-vp",
        "label": "475 VP",
        "currencyUnits": 475,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.85,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "1000-vp",
        "label": "1,000 VP",
        "currencyUnits": 1000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.55,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 9.45,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 9.6,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2050-vp",
        "label": "2,050 VP",
        "currencyUnits": 2050,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 18.89,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 18.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 18.85,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "3650-vp",
        "label": "3,650 VP",
        "currencyUnits": 3650,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 34.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 34.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 34.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 32.89,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 34.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 31.95,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 32.75,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "5350-vp",
        "label": "5,350 VP",
        "currencyUnits": 5350,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.65,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 45.2,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 46.2,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "11000-vp",
        "label": "11,000 VP",
        "currencyUnits": 11000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.5,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 88.95,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 91.2,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "pubg-mobile",
    "name": "PUBG Mobile",
    "shortName": "PUBG Mobile UC",
    "publisher": "Krafton / Tencent",
    "category": "battle-royale-fps",
    "isGiftCard": false,
    "currencyName": "UC",
    "unitBasis": 100,
    "unitLabel": "100 UC",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "60-uc",
        "label": "60 UC",
        "currencyUnits": 60,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 0.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 0.89,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 0.88,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 0.94,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "325-uc",
        "label": "300 + 25 UC",
        "currencyUnits": 300,
        "standardBonusUnits": 25,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 4.99,
            "bonusUnits": 15,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.35,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.32,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.65,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "660-uc",
        "label": "600 + 60 UC",
        "currencyUnits": 600,
        "standardBonusUnits": 60,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 9.99,
            "bonusUnits": 30,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.55,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 8.59,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.15,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "1800-uc",
        "label": "1,500 + 300 UC",
        "currencyUnits": 1500,
        "standardBonusUnits": 300,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 24.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 24.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 24.99,
            "bonusUnits": 75,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 21.15,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 21.35,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 22.8,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 24.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "3850-uc",
        "label": "3,000 + 850 UC",
        "currencyUnits": 3000,
        "standardBonusUnits": 850,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 49.99,
            "bonusUnits": 150,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 41.95,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.35,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 45.2,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "8100-uc",
        "label": "6,000 + 2,100 UC",
        "currencyUnits": 6000,
        "standardBonusUnits": 2100,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 99.99,
            "bonusUnits": 300,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 82.9,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 83.6,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 89.5,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "mobile-legends",
    "name": "Mobile Legends: Bang Bang",
    "shortName": "MLBB Diamonds",
    "publisher": "Moonton",
    "category": "moba-sandbox",
    "isGiftCard": false,
    "currencyName": "Diamonds",
    "unitBasis": 100,
    "unitLabel": "100 Diamonds",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "weekly-pass",
        "label": "Weekly Diamond Pass",
        "currencyUnits": 220,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 1.99,
        "isPass": true,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 1.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 1.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 1.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 1.69,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–3 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 1.72,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 1.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "257-diamonds",
        "label": "234 + 23 Diamonds",
        "currencyUnits": 234,
        "standardBonusUnits": 23,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 5.49,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 5.49,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 5.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.89,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.59,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–3 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.65,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 5.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "706-diamonds",
        "label": "625 + 81 Diamonds",
        "currencyUnits": 625,
        "standardBonusUnits": 81,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 14.49,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 14.49,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 14.19,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 12.75,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 11.95,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–3 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 12.09,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 14.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2195-diamonds",
        "label": "1,860 + 335 Diamonds",
        "currencyUnits": 1860,
        "standardBonusUnits": 335,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 42.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 42.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 41.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 37.8,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 35.4,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–3 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 35.9,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 42.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "5532-diamonds",
        "label": "4,649 + 883 Diamonds",
        "currencyUnits": 4649,
        "standardBonusUnits": 883,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 104.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 104.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 102.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.2,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 86.5,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–3 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 87.4,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 104.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "free-fire",
    "name": "Garena Free Fire",
    "shortName": "Free Fire Diamonds",
    "publisher": "Garena",
    "category": "battle-royale-fps",
    "isGiftCard": false,
    "currencyName": "Diamonds",
    "unitBasis": 100,
    "unitLabel": "100 Diamonds",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "100-ff",
        "label": "100 + 10 Diamonds",
        "currencyUnits": 100,
        "standardBonusUnits": 10,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 0.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 0.93,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 0.89,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "520-ff",
        "label": "520 + 52 Diamonds",
        "currencyUnits": 520,
        "standardBonusUnits": 52,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.95,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.55,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.35,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "1060-ff",
        "label": "1,060 + 106 Diamonds",
        "currencyUnits": 1060,
        "standardBonusUnits": 106,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 9.89,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.05,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.65,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "2180-ff",
        "label": "2,180 + 218 Diamonds",
        "currencyUnits": 2180,
        "standardBonusUnits": 218,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 19.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 17.95,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 17.15,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "5600-ff",
        "label": "5,600 + 560 Diamonds",
        "currencyUnits": 5600,
        "standardBonusUnits": 560,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 44.5,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 42.4,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "steam",
    "name": "Steam Wallet",
    "shortName": "Steam Gift Cards",
    "publisher": "Valve",
    "category": "gift-card",
    "isGiftCard": true,
    "currencyName": "Steam Wallet USD",
    "unitBasis": 10,
    "unitLabel": "$10 Face Value",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "steam-20",
        "label": "$20 Steam Wallet Card",
        "currencyUnits": 20,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 20,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 20,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 19.7,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 19.8,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 19.7,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 20,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "steam-50",
        "label": "$50 Steam Wallet Card",
        "currencyUnits": 50,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 50,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 48.25,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 48.75,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 48.5,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "steam-100",
        "label": "$100 Steam Wallet Card",
        "currencyUnits": 100,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 100,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 100,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 96.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 97.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 97,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 100,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "playstation",
    "name": "PlayStation Store (PSN)",
    "shortName": "PSN Gift Cards",
    "publisher": "Sony Interactive Entertainment",
    "category": "gift-card",
    "isGiftCard": true,
    "currencyName": "PSN Wallet USD",
    "unitBasis": 10,
    "unitLabel": "$10 Face Value",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "psn-25",
        "label": "$25 PSN Gift Card (US)",
        "currencyUnits": 25,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 25,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 25,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 22.88,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 23.25,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 23.63,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "psn-50",
        "label": "$50 PSN Gift Card (US)",
        "currencyUnits": 50,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 50,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 44.25,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 45.25,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.25,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "psn-100",
        "label": "$100 PSN Gift Card (US)",
        "currencyUnits": 100,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 100,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 100,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 88.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 90.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.5,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "xbox",
    "name": "Xbox Digital Gift Cards",
    "shortName": "Xbox Gift Cards",
    "publisher": "Microsoft",
    "category": "gift-card",
    "isGiftCard": true,
    "currencyName": "Xbox / Microsoft USD",
    "unitBasis": 10,
    "unitLabel": "$10 Face Value",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "xbox-25",
        "label": "$25 Xbox Gift Card (US)",
        "currencyUnits": 25,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 25,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 25,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 22.75,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 23.13,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 23.5,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "xbox-50",
        "label": "$50 Xbox Gift Card (US)",
        "currencyUnits": 50,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 50,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 44,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 45,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "xbox-100",
        "label": "$100 Xbox Gift Card (US)",
        "currencyUnits": 100,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 100,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 100,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 88,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 90,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "nintendo-eshop",
    "name": "Nintendo eShop",
    "shortName": "Nintendo eShop Cards",
    "publisher": "Nintendo",
    "category": "gift-card",
    "isGiftCard": true,
    "currencyName": "eShop Credit USD",
    "unitBasis": 10,
    "unitLabel": "$10 Face Value",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "eshop-20",
        "label": "$20 Nintendo eShop Card (US)",
        "currencyUnits": 20,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 20,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 20,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 18.4,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 18.7,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 18.9,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "eshop-35",
        "label": "$35 Nintendo eShop Card (US)",
        "currencyUnits": 35,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 35,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 35,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 32.2,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 32.73,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 33.07,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "eshop-50",
        "label": "$50 Nintendo eShop Card (US)",
        "currencyUnits": 50,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 50,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 44.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 45.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.25,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "eshop-70",
        "label": "$70 Nintendo eShop Card (US)",
        "currencyUnits": 70,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 70,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 70,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 62.3,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 63.7,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 64.75,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "gta-online",
    "name": "GTA Online",
    "shortName": "GTA Online",
    "publisher": "Rockstar Games",
    "category": "battle-royale-fps",
    "isGiftCard": true,
    "currencyName": "GTA$ Shark Cards",
    "unitBasis": 1000000,
    "unitLabel": "1M GTA$",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "bull-shark",
        "label": "Bull Shark Card (600K GTA$)",
        "currencyUnits": 600000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.39,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 8.89,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 9.09,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "great-white-shark",
        "label": "Great White Shark Card (1.5M GTA$)",
        "currencyUnits": 1500000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 18.79,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 17.79,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 18.19,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "whale-shark",
        "label": "Whale Shark Card (4.25M GTA$)",
        "currencyUnits": 4250000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 45.49,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 41.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 42.99,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "megalodon-shark",
        "label": "Megalodon Shark Card (10M GTA$)",
        "currencyUnits": 10000000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 90.99,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 82.99,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 85.99,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "call-of-duty-mobile",
    "name": "Call of Duty: Mobile",
    "shortName": "COD Mobile CP",
    "publisher": "Activision",
    "category": "battle-royale-fps",
    "isGiftCard": false,
    "currencyName": "COD Points (CP)",
    "unitBasis": 100,
    "unitLabel": "100 CP",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "420-cp",
        "label": "400 + 20 CP",
        "currencyUnits": 400,
        "standardBonusUnits": 20,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.52,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.77,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "880-cp",
        "label": "800 + 80 CP",
        "currencyUnits": 800,
        "standardBonusUnits": 80,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 9.04,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.54,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2400-cp",
        "label": "2,000 + 400 CP",
        "currencyUnits": 2000,
        "standardBonusUnits": 400,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 24.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 24.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 21.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 21.87,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 24.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 23.87,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 24.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "5000-cp",
        "label": "4,000 + 1,000 CP",
        "currencyUnits": 4000,
        "standardBonusUnits": 1000,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 42.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "10800-cp",
        "label": "8,000 + 2,800 CP",
        "currencyUnits": 8000,
        "standardBonusUnits": 2800,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 84.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 85.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "call-of-duty-warzone",
    "name": "Call of Duty: Warzone & Black Ops",
    "shortName": "COD Warzone CP",
    "publisher": "Activision",
    "category": "battle-royale-fps",
    "isGiftCard": true,
    "currencyName": "COD Points (CP)",
    "unitBasis": 100,
    "unitLabel": "100 CP",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "1100-cp",
        "label": "1,100 COD Points",
        "currencyUnits": 1100,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.54,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 9.34,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 9.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2400-cp",
        "label": "2,400 COD Points",
        "currencyUnits": 2400,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 19.09,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 18.69,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 18.99,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "5000-cp",
        "label": "5,000 COD Points",
        "currencyUnits": 5000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 39.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 39.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 36.99,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 39.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 37.39,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 37.99,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "9500-cp",
        "label": "9,500 COD Points",
        "currencyUnits": 9500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 74.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 74.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 69.37,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 74.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 66.37,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 67.87,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "13000-cp",
        "label": "13,000 COD Points",
        "currencyUnits": 13000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.49,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 88.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 90.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "ea-sports-fc",
    "name": "EA Sports FC 26",
    "shortName": "EA Sports FC 26",
    "publisher": "EA Sports",
    "category": "moba-sandbox",
    "isGiftCard": true,
    "currencyName": "FC Points",
    "unitBasis": 1000,
    "unitLabel": "1,000 FP",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "1050-fp",
        "label": "1,050 FC Points",
        "currencyUnits": 1050,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 9.14,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.44,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 9.24,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 9.39,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2800-fp",
        "label": "2,800 FC Points",
        "currencyUnits": 2800,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 24.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 24.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 22.37,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 23.62,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 23.12,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 23.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "5900-fp",
        "label": "5,900 FC Points",
        "currencyUnits": 5900,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 43.49,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 45.74,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 43.74,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 44.74,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "12000-fp",
        "label": "12,000 FC Points",
        "currencyUnits": 12000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 86.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 91.49,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 87.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 89.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "18500-fp",
        "label": "18,500 FC Points",
        "currencyUnits": 18500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 149.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 149.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 130.49,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 137.24,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 131.24,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 134.24,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "apex-legends",
    "name": "Apex Legends",
    "shortName": "Apex Coins",
    "publisher": "Electronic Arts",
    "category": "battle-royale-fps",
    "isGiftCard": true,
    "currencyName": "Apex Coins",
    "unitBasis": 1000,
    "unitLabel": "1,000 Coins",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "1000-ac",
        "label": "1,000 Apex Coins",
        "currencyUnits": 1000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.44,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 9.14,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 9.34,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2150-ac",
        "label": "2,150 Apex Coins",
        "currencyUnits": 2150,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 18.89,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 18.29,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 18.69,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "4350-ac",
        "label": "4,350 Apex Coins",
        "currencyUnits": 4350,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 39.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 39.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 36.59,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 39.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 36.59,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 37.39,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "6700-ac",
        "label": "6,700 Apex Coins",
        "currencyUnits": 6700,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 59.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 59.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 54.89,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 59.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 52.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 53.69,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "11500-ac",
        "label": "11,500 Apex Coins",
        "currencyUnits": 11500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 91.49,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 87.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 89.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "marvel-rivals",
    "name": "Marvel Rivals",
    "shortName": "Marvel Rivals",
    "publisher": "NetEase Games",
    "category": "battle-royale-fps",
    "isGiftCard": false,
    "currencyName": "Lattices",
    "unitBasis": 100,
    "unitLabel": "100 Lattices",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "100-lattices",
        "label": "100 Lattices",
        "currencyUnits": 100,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 0.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 0.88,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 0.89,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 0.94,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 0.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "500-lattices",
        "label": "500 Lattices",
        "currencyUnits": 500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.44,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.47,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "1000-lattices",
        "label": "1,000 Lattices",
        "currencyUnits": 1000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.89,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 8.94,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2180-lattices",
        "label": "2,180 Lattices",
        "currencyUnits": 2180,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 17.29,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 17.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 18.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "5680-lattices",
        "label": "5,680 Lattices",
        "currencyUnits": 5680,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 42.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 45.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "11680-lattices",
        "label": "11,680 Lattices",
        "currencyUnits": 11680,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 84.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 85.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 91.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "league-of-legends",
    "name": "League of Legends",
    "shortName": "League of Legends RP",
    "publisher": "Riot Games",
    "category": "moba-sandbox",
    "isGiftCard": false,
    "currencyName": "Riot Points (RP)",
    "unitBasis": 1000,
    "unitLabel": "1,000 RP",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "575-rp",
        "label": "575 RP",
        "currencyUnits": 575,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.77,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 4.69,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 4.77,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "1380-rp",
        "label": "1,380 RP",
        "currencyUnits": 1380,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 10.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 10.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 10.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 10.5,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 10.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 10.33,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 10.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2800-rp",
        "label": "2,800 RP",
        "currencyUnits": 2800,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 21.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 21.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 21.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 21,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 21.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 20.67,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 21,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "6500-rp",
        "label": "6,500 RP",
        "currencyUnits": 6500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.24,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 44.74,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 45.74,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "13500-rp",
        "label": "13,500 RP",
        "currencyUnits": 13500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.49,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 89.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 91.49,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "brawl-stars",
    "name": "Brawl Stars",
    "shortName": "Brawl Stars Gems",
    "publisher": "Supercell",
    "category": "moba-sandbox",
    "isGiftCard": false,
    "currencyName": "Gems",
    "unitBasis": 100,
    "unitLabel": "100 Gems",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "80-gems",
        "label": "80 Gems",
        "currencyUnits": 80,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.52,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.77,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "170-gems",
        "label": "170 Gems",
        "currencyUnits": 170,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 9.04,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.54,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "360-gems",
        "label": "360 Gems",
        "currencyUnits": 360,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 17.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 17.59,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 19.09,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "950-gems",
        "label": "950 Gems",
        "currencyUnits": 950,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 42.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2000-gems",
        "label": "2,000 Gems",
        "currencyUnits": 2000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 84.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 85.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "brawl-pass-plus",
        "label": "Brawl Pass Plus",
        "currencyUnits": 1,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "isPass": true,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 9.04,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.54,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "clash-of-clans",
    "name": "Clash of Clans",
    "shortName": "Clash of Clans",
    "publisher": "Supercell",
    "category": "moba-sandbox",
    "isGiftCard": false,
    "currencyName": "Gems",
    "unitBasis": 1000,
    "unitLabel": "1,000 Gems",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "500-gems",
        "label": "500 Gems",
        "currencyUnits": 500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.52,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.77,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "1200-gems",
        "label": "1,200 Gems",
        "currencyUnits": 1200,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 9.04,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.54,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2500-gems",
        "label": "2,500 Gems",
        "currencyUnits": 2500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 17.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 17.59,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 19.09,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "6500-gems",
        "label": "6,500 Gems",
        "currencyUnits": 6500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 42.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "14000-gems",
        "label": "14,000 Gems",
        "currencyUnits": 14000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 84.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 85.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "gold-pass",
        "label": "Gold Pass (Monthly)",
        "currencyUnits": 1,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 6.99,
        "isPass": true,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 6.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 6.29,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 6.33,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 6.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 6.68,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 6.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "clash-royale",
    "name": "Clash Royale",
    "shortName": "Clash Royale",
    "publisher": "Supercell",
    "category": "moba-sandbox",
    "isGiftCard": false,
    "currencyName": "Gems",
    "unitBasis": 1000,
    "unitLabel": "1,000 Gems",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "500-gems",
        "label": "500 Gems",
        "currencyUnits": 500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.52,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.77,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "1200-gems",
        "label": "1,200 Gems",
        "currencyUnits": 1200,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 9.04,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.54,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "2500-gems",
        "label": "2,500 Gems",
        "currencyUnits": 2500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 17.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 17.59,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 19.09,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "6500-gems",
        "label": "6,500 Gems",
        "currencyUnits": 6500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 42.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 46.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "14000-gems",
        "label": "14,000 Gems",
        "currencyUnits": 14000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 84.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 85.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 92.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "pass-royale",
        "label": "Diamond Pass Royale",
        "currencyUnits": 1,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 11.99,
        "isPass": true,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 11.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 10.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 10.85,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 11.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 11.45,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "whiteout-survival",
    "name": "Whiteout Survival",
    "shortName": "Whiteout Survival",
    "publisher": "Century Games",
    "category": "gacha-rpg",
    "isGiftCard": false,
    "currencyName": "Frost Stars",
    "unitBasis": 100,
    "unitLabel": "100 Frost Stars",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "499-fs",
        "label": "499 Frost Stars",
        "currencyUnits": 499,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.47,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "999-fs",
        "label": "999 Frost Stars",
        "currencyUnits": 999,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 8.94,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "2499-fs",
        "label": "2,499 Frost Stars",
        "currencyUnits": 2499,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 24.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 24.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 21.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 21.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 23.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "4999-fs",
        "label": "4,999 Frost Stars",
        "currencyUnits": 4999,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 42.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 45.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "9999-fs",
        "label": "9,999 Frost Stars",
        "currencyUnits": 9999,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 84.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 84.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 91.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "last-war-survival",
    "name": "Last War: Survival",
    "shortName": "Last War: Survival",
    "publisher": "FirstFun",
    "category": "gacha-rpg",
    "isGiftCard": false,
    "currencyName": "Gold Bricks",
    "unitBasis": 100,
    "unitLabel": "100 Gold Bricks",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "500-gb",
        "label": "500 Gold Bricks",
        "currencyUnits": 500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.47,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "1000-gb",
        "label": "1,000 Gold Bricks",
        "currencyUnits": 1000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 8.94,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "2500-gb",
        "label": "2,500 Gold Bricks",
        "currencyUnits": 2500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 24.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 24.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 21.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 21.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 23.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "5000-gb",
        "label": "5,000 Gold Bricks",
        "currencyUnits": 5000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 42.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 45.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "10000-gb",
        "label": "10,000 Gold Bricks",
        "currencyUnits": 10000,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 84.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 84.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 91.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "nikke",
    "name": "GODDESS OF VICTORY: NIKKE",
    "shortName": "NIKKE Gems",
    "publisher": "Level Infinite / Shift Up",
    "category": "gacha-rpg",
    "isGiftCard": false,
    "currencyName": "Gems",
    "unitBasis": 100,
    "unitLabel": "100 Gems",
    "uidRequired": true,
    "supportsFirstTimeDouble": true,
    "packs": [
      {
        "id": "320-gems",
        "label": "320 Gems",
        "currencyUnits": 320,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 4.99,
            "bonusUnits": 16,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.42,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.44,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.72,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "720-gems",
        "label": "720 Gems",
        "currencyUnits": 720,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 9.99,
            "bonusUnits": 36,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.84,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 8.89,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.44,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "1500-gems",
        "label": "1,500 Gems",
        "currencyUnits": 1500,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 19.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 19.99,
            "bonusUnits": 80,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 17.19,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 17.29,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 19.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 18.89,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "4200-gems",
        "label": "4,200 Gems",
        "currencyUnits": 4200,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 49.99,
            "bonusUnits": 210,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 41.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 42.39,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 45.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "6200-gems",
        "label": "6,200 + 1,500 Gems",
        "currencyUnits": 6200,
        "standardBonusUnits": 1500,
        "firstTimeDoubleEligible": true,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 99.99,
            "bonusUnits": 350,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 83.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 84.79,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 91.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      },
      {
        "id": "30-day-supply",
        "label": "30-Day Supply",
        "currencyUnits": 3330,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "isPass": true,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.42,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "ldshop",
            "listedPriceUsd": 4.44,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "2–8 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.72,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "honor-of-kings",
    "name": "Honor of Kings",
    "shortName": "Honor of Kings",
    "publisher": "Level Infinite",
    "category": "moba-sandbox",
    "isGiftCard": false,
    "currencyName": "Tokens",
    "unitBasis": 100,
    "unitLabel": "100 Tokens",
    "uidRequired": true,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "440-tokens",
        "label": "400 + 40 Tokens",
        "currencyUnits": 400,
        "standardBonusUnits": 40,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 4.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 4.99,
            "bonusUnits": 20,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 4.47,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 4.72,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 4.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "880-tokens",
        "label": "800 + 80 Tokens",
        "currencyUnits": 800,
        "standardBonusUnits": 80,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 9.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 9.99,
            "bonusUnits": 45,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 8.94,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.44,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 9.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "2760-tokens",
        "label": "2,400 + 360 Tokens",
        "currencyUnits": 2400,
        "standardBonusUnits": 360,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 29.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 29.99,
            "bonusUnits": 140,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 25.94,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 28.34,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 29.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "4800-tokens",
        "label": "4,000 + 800 Tokens",
        "currencyUnits": 4000,
        "standardBonusUnits": 800,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 49.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 49.99,
            "bonusUnits": 240,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 42.24,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 45.74,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 49.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "9600-tokens",
        "label": "8,000 + 1,600 Tokens",
        "currencyUnits": 8000,
        "standardBonusUnits": 1600,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 99.99,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "Official Store Direct",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "midasbuy",
            "listedPriceUsd": 99.99,
            "bonusUnits": 500,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "lootbar",
            "listedPriceUsd": 84.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "codashop",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 91.49,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "1–5 min",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 99.99,
            "deliveryMethod": "UID Direct Top-Up",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "apple-app-store",
    "name": "Apple App Store & iTunes",
    "shortName": "Apple Gift Cards",
    "publisher": "Apple",
    "category": "gift-card",
    "isGiftCard": true,
    "currencyName": "Apple Account USD",
    "unitBasis": 10,
    "unitLabel": "$10 Face Value",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "apple-15",
        "label": "$15 Apple Gift Card (US)",
        "currencyUnits": 15,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 15,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 15,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 14.55,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 14.7,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 14.63,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "apple-25",
        "label": "$25 Apple Gift Card (US)",
        "currencyUnits": 25,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 25,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 25,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 24.25,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 24.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 24.38,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "apple-50",
        "label": "$50 Apple Gift Card (US)",
        "currencyUnits": 50,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 50,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 47,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 47.75,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 47.75,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "apple-100",
        "label": "$100 Apple Gift Card (US)",
        "currencyUnits": 100,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 100,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 100,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 94,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 95.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 95.5,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  },
  {
    "slug": "google-play",
    "name": "Google Play",
    "shortName": "Google Play Cards",
    "publisher": "Google",
    "category": "gift-card",
    "isGiftCard": true,
    "currencyName": "Google Play USD",
    "unitBasis": 10,
    "unitLabel": "$10 Face Value",
    "uidRequired": false,
    "supportsFirstTimeDouble": false,
    "packs": [
      {
        "id": "gplay-10",
        "label": "$10 Google Play Card (US)",
        "currencyUnits": 10,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 10,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 10,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 9.65,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 9.75,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 9.7,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 10,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "gplay-25",
        "label": "$25 Google Play Card (US)",
        "currencyUnits": 25,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 25,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 25,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 24.13,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 24.38,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 24.25,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 25,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "gplay-50",
        "label": "$50 Google Play Card (US)",
        "currencyUnits": 50,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 50,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 46.75,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 47.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 47.5,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 50,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      },
      {
        "id": "gplay-100",
        "label": "$100 Google Play Card (US)",
        "currencyUnits": 100,
        "standardBonusUnits": 0,
        "firstTimeDoubleEligible": false,
        "officialPriceUsd": 100,
        "offers": [
          {
            "platformSlug": "official-store",
            "listedPriceUsd": 100,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "eneba",
            "listedPriceUsd": 93.5,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "g2a",
            "listedPriceUsd": 95,
            "deliveryMethod": "Marketplace Key",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "seagm",
            "listedPriceUsd": 95,
            "deliveryMethod": "Authorized Pin",
            "deliveryMinutes": "Instant",
            "inStock": true
          },
          {
            "platformSlug": "razer-gold",
            "listedPriceUsd": 100,
            "deliveryMethod": "Official Gift Code",
            "deliveryMinutes": "Instant",
            "inStock": true
          }
        ]
      }
    ]
  }
];

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function formatUsd(n: number): string {
  const abs = Math.abs(n);
  const formatted = `$${abs.toFixed(2)}`;
  return n < 0 ? `-${formatted}` : formatted;
}

export function formatSignedUsd(n: number): string {
  if (Math.abs(n) < 0.005) return "$0.00";
  return n > 0 ? `+${formatUsd(n)}` : formatUsd(n);
}

export function formatPct(n: number): string {
  return `${n.toFixed(1)}%`;
}

export function getPlatformProfile(slug: string): TopUpPlatformProfile | undefined {
  const key = slug.trim().toLowerCase();
  return TOPUP_PLATFORMS.find(
    (p) => p.slug === key || p.shortName.toLowerCase() === key || p.name.toLowerCase() === key
  );
}

export function getGameCatalogEntry(slug: string): GameCatalogEntry | undefined {
  const key = slug.trim().toLowerCase();
  return BENCHMARK_GAMES.find(
    (g) => g.slug === key || g.shortName.toLowerCase() === key || g.name.toLowerCase() === key
  );
}

/**
 * Computes effective delivered currency units accounting for first-time 2x top-up bonuses
 * (which double base units and replace standard repeat bonus) plus any platform bonus units.
 */
export function computeEffectiveUnits(
  pack: Pick<GamePack, "currencyUnits" | "standardBonusUnits" | "firstTimeDoubleEligible">,
  extraPlatformBonusUnits = 0,
  firstTimeDouble = false
): number {
  if (firstTimeDouble && pack.firstTimeDoubleEligible) {
    return pack.currencyUnits * 2 + extraPlatformBonusUnits;
  }
  return pack.currencyUnits + pack.standardBonusUnits + extraPlatformBonusUnits;
}

/**
 * Standalone true out-of-pocket checkout cost formula for any top-up or digital gift card.
 *
 *   checkoutFeeUsd = round2(listedPriceUsd * (feePercent / 100) + feeFixedUsd)
 *   trueTotalUsd   = round2(listedPriceUsd + checkoutFeeUsd)
 *   savedVsOfficialUsd = round2(officialPriceUsd - trueTotalUsd)
 */
export function calculateTrueCheckoutCost(
  input: StandaloneCheckoutInput
): StandaloneCheckoutResult {
  const {
    listedPriceUsd,
    officialPriceUsd,
    feeSchedule,
    currencyUnits,
    standardBonusUnits = 0,
    extraBonusUnits = 0,
    firstTimeDoubleEligible = false,
    firstTimeDouble = false,
    unitBasis = 100,
    razerSilverRebatePct = 0,
    isOfficialBenchmark = false,
  } = input;

  const checkoutFeeUsd = round2(
    listedPriceUsd * (feeSchedule.percent / 100) + feeSchedule.fixedUsd
  );
  const trueTotalUsd = round2(listedPriceUsd + checkoutFeeUsd);
  const effectiveUnits = computeEffectiveUnits(
    { currencyUnits, standardBonusUnits, firstTimeDoubleEligible },
    extraBonusUnits,
    firstTimeDouble
  );
  const effectiveCostPerBasisUsd =
    effectiveUnits > 0 ? (trueTotalUsd / effectiveUnits) * unitBasis : trueTotalUsd;
  const effectiveCostPer100UnitsUsd =
    effectiveUnits > 0 ? (trueTotalUsd / effectiveUnits) * 100 : trueTotalUsd;

  const advertisedDiscountPct =
    officialPriceUsd > 0 ? ((officialPriceUsd - listedPriceUsd) / officialPriceUsd) * 100 : 0;
  const savedVsOfficialUsd = round2(officialPriceUsd - trueTotalUsd);
  const savedVsOfficialPct =
    officialPriceUsd > 0 ? (savedVsOfficialUsd / officialPriceUsd) * 100 : 0;

  const razerSilverValueUsd =
    razerSilverRebatePct > 0 && feeSchedule.supported
      ? round2(trueTotalUsd * (razerSilverRebatePct / 100))
      : 0;
  const netAfterRebateUsd = round2(trueTotalUsd - razerSilverValueUsd);

  return {
    listedPriceUsd,
    feePercent: feeSchedule.percent,
    feeFixedUsd: feeSchedule.fixedUsd,
    checkoutFeeUsd,
    trueTotalUsd,
    effectiveUnits,
    unitBasis,
    effectiveCostPerBasisUsd,
    effectiveCostPer100UnitsUsd,
    officialBenchmarkUsd: officialPriceUsd,
    advertisedDiscountPct,
    savedVsOfficialUsd,
    savedVsOfficialPct,
    razerSilverValueUsd,
    netAfterRebateUsd,
    exceedsOfficial: !isOfficialBenchmark && trueTotalUsd > officialPriceUsd + 0.005,
  };
}

/**
 * Compares all platform offers for a given game pack on a specific payment rail,
 * sorted by supported payment methods first, then lowest true out-of-pocket total,
 * then lowest effective cost per currency basis.
 */
export function computePackComparison(params: {
  game: GameCatalogEntry;
  pack: GamePack;
  platforms?: readonly TopUpPlatformProfile[];
  paymentMethod: PaymentMethodId;
  firstTimeDouble?: boolean;
}): ComputedOfferRow[] {
  const {
    game,
    pack,
    platforms = TOPUP_PLATFORMS,
    paymentMethod,
    firstTimeDouble = false,
  } = params;
  const platformMap = new Map(platforms.map((p) => [p.slug, p]));
  const officialBenchmarkUsd = pack.officialPriceUsd;

  const rows: ComputedOfferRow[] = [];

  for (const offer of pack.offers) {
    const platform = platformMap.get(offer.platformSlug);
    if (!platform) continue;

    const feeCfg = platform.checkoutFees[paymentMethod];
    const supported = feeCfg.supported;
    const activeFee = supported ? feeCfg : platform.checkoutFees.card;

    const calc = calculateTrueCheckoutCost({
      listedPriceUsd: offer.listedPriceUsd,
      officialPriceUsd: officialBenchmarkUsd,
      feeSchedule: { ...activeFee, supported },
      currencyUnits: pack.currencyUnits,
      standardBonusUnits: pack.standardBonusUnits,
      extraBonusUnits: offer.bonusUnits ?? 0,
      firstTimeDoubleEligible: pack.firstTimeDoubleEligible,
      firstTimeDouble,
      unitBasis: game.unitBasis,
      razerSilverRebatePct: platform.razerSilverRebatePct ?? 0,
      isOfficialBenchmark: platform.isOfficialBenchmark,
    });

    rows.push({
      platform,
      offer,
      supportedForPayment: supported,
      paymentNote: feeCfg.note,
      listedPriceUsd: offer.listedPriceUsd,
      feePercent: activeFee.percent,
      feeFixedUsd: activeFee.fixedUsd,
      checkoutFeeUsd: calc.checkoutFeeUsd,
      trueTotalUsd: calc.trueTotalUsd,
      effectiveUnits: calc.effectiveUnits,
      effectiveCostPerBasis: calc.effectiveCostPerBasisUsd,
      effectiveCostPer100Units: calc.effectiveCostPer100UnitsUsd,
      officialBenchmarkUsd,
      savedVsOfficialUsd: calc.savedVsOfficialUsd,
      savedVsOfficialPct: calc.savedVsOfficialPct,
      razerSilverValueUsd: calc.razerSilverValueUsd,
      exceedsOfficial: calc.exceedsOfficial,
    });
  }

  return rows.sort((a, b) => {
    if (a.supportedForPayment !== b.supportedForPayment) {
      return a.supportedForPayment ? -1 : 1;
    }
    if (Math.abs(a.trueTotalUsd - b.trueTotalUsd) > 0.005) {
      return a.trueTotalUsd - b.trueTotalUsd;
    }
    return a.effectiveCostPerBasis - b.effectiveCostPerBasis;
  });
}

/**
 * Compares all 4 payment rails (Card, PayPal, Apple Pay, Razer Gold) side-by-side
 * for a single store offer to show exact checkout surcharge drift.
 */
export function comparePaymentRailsForOffer(params: {
  game: GameCatalogEntry;
  pack: GamePack;
  offer: PlatformOffer;
  platform: TopUpPlatformProfile;
  firstTimeDouble?: boolean;
}): PaymentRailComparisonRow[] {
  const { game, pack, offer, platform, firstTimeDouble = false } = params;

  return PAYMENT_METHODS.map((pm) => {
    const fee = platform.checkoutFees[pm.id];
    const calc = calculateTrueCheckoutCost({
      listedPriceUsd: offer.listedPriceUsd,
      officialPriceUsd: pack.officialPriceUsd,
      feeSchedule: fee,
      currencyUnits: pack.currencyUnits,
      standardBonusUnits: pack.standardBonusUnits,
      extraBonusUnits: offer.bonusUnits ?? 0,
      firstTimeDoubleEligible: pack.firstTimeDoubleEligible,
      firstTimeDouble,
      unitBasis: game.unitBasis,
      razerSilverRebatePct: pm.id === "razer-gold" ? platform.razerSilverRebatePct ?? 0 : 0,
      isOfficialBenchmark: platform.isOfficialBenchmark,
    });

    return {
      paymentMethod: pm.id,
      paymentLabel: pm.shortLabel,
      supported: fee.supported,
      feePercent: fee.percent,
      feeFixedUsd: fee.fixedUsd,
      checkoutFeeUsd: fee.supported ? calc.checkoutFeeUsd : 0,
      trueTotalUsd: fee.supported ? calc.trueTotalUsd : 0,
      savedVsOfficialUsd: fee.supported ? calc.savedVsOfficialUsd : 0,
      savedVsOfficialPct: fee.supported ? calc.savedVsOfficialPct : 0,
      razerSilverValueUsd: fee.supported ? calc.razerSilverValueUsd : 0,
      exceedsOfficial: fee.supported ? calc.exceedsOfficial : false,
      note: fee.note,
    };
  });
}

/**
 * Strict zero-password-sharing & UID-only compliance validator.
 * Rejects any top-up workflow that requests credentials, 2FA codes, session tokens,
 * or gray-market VPN/account-login handovers.
 */
export function validateUidOnlyCompliance(
  input: UidSafetyAuditInput
): UidSafetyAuditResult {
  const violations: string[] = [];
  const warnings: string[] = [];

  if (input.requestsAccountPassword) {
    violations.push(
      "CRITICAL: Requests game account password (violates publisher ToS and risks permanent ban/account theft)."
    );
  }
  if (input.requestsEmailLoginCredentials) {
    violations.push(
      "CRITICAL: Requests email/SSO login credentials for manual login top-up."
    );
  }
  if (input.requestsTwoFactorCode) {
    violations.push(
      "CRITICAL: Requests 2FA/OTP verification code, granting full account takeover capability."
    );
  }
  if (input.requestsSessionCookieOrToken) {
    violations.push(
      "CRITICAL: Requests auth cookie or session token."
    );
  }
  if (input.usesSharedAccountOrVpnRegionBypass) {
    violations.push(
      "CRITICAL: Relies on VPN region arbitrage or shared account handover (high chargeback/ban risk)."
    );
  }

  const methodApproved = (APPROVED_ZERO_LOGIN_DELIVERY_METHODS as readonly string[]).includes(
    input.deliveryMethod
  );
  if (!methodApproved) {
    violations.push(
      `Unsupported or unsafe delivery method "${input.deliveryMethod}". Allowed methods: ${APPROVED_ZERO_LOGIN_DELIVERY_METHODS.join(", ")}.`
    );
  }

  if (input.deliveryMethod === "UID Direct Top-Up") {
    const uid = (input.playerUid ?? "").trim();
    if (!uid) {
      violations.push("UID Direct Top-Up requires a non-empty public player UID.");
    } else if (uid.includes("@") || uid.includes(":") || /s/.test(uid)) {
      violations.push(
        "Player UID contains email/delimiter/whitespace characters — never pass email or password in the UID field."
      );
    } else if (!/^[A-Za-z0-9#_-]{5,32}$/.test(uid)) {
      warnings.push(
        `Player UID "${uid}" has an unusual length or character format; verify in-game before checkout.`
      );
    }
  }

  if (input.deliveryMethod === "Marketplace Key") {
    warnings.push(
      "Peer-to-peer marketplace keys carry higher gateway surcharges (4.9%–6.4%) and seller-reputation variance; verify region lock and seller rating."
    );
  }

  if (input.platformSlug) {
    const platform = getPlatformProfile(input.platformSlug);
    if (!platform) {
      warnings.push(`Platform "${input.platformSlug}" is not in the audited UID-only registry.`);
    } else if (platform.safetyTier === "marketplace") {
      warnings.push(
        `${platform.name} is an open marketplace tier — double-check checkout fees and region lock before paying.`
      );
    }
  }

  const compliant = violations.length === 0;
  const riskLevel: UidSafetyAuditResult["riskLevel"] = !compliant
    ? "critical"
    : warnings.length > 0
      ? "caution"
      : "safe";
  const safetyScore = Math.max(0, 100 - violations.length * 40 - warnings.length * 10);

  return {
    compliant,
    riskLevel,
    safetyScore,
    violations,
    warnings,
  };
}
