# game-topup-true-checkout-cost-formulas

Zero-dependency TypeScript formulas for calculating **true out-of-pocket game top-up and digital gift card checkout costs** after payment-rail surcharges (`Card`, `PayPal`, `Apple Pay`, `Razer Gold`), net savings vs. official MSRP, first-time 2x bonus unit rates (`cost per 100 units`), and strict **UID-only / zero-password-sharing** compliance validation.

Powering the transparent checkout fee comparisons on [TopUpChart](https://topupchart.com/).

## Why Advertised Sticker Discounts Mislead Buyers

Third-party game top-up storefronts and digital key marketplaces frequently advertise `3%–18%` off sticker prices on product cards, then add `2.2%–6.4% + $0.25–$0.60` in payment-gateway and service surcharges on the final checkout screen.

### The Gift Card Fee Trap (Real Math)
Consider a **$50 Steam Wallet Card** listed at **$48.25** (an advertised `3.5%` discount) on a marketplace charging `4.9% + $0.45` for Credit Card or `5.8% + $0.50` for PayPal:

```text
Card checkout fee   = round2(48.25 * 0.049 + 0.45) = $2.81
Card true total     = $48.25 + $2.81               = $51.06  (+$1.06 ABOVE $50 MSRP!)

PayPal checkout fee = round2(48.25 * 0.058 + 0.50) = $3.30
PayPal true total   = $48.25 + $3.30               = $51.55  (+$1.55 ABOVE $50 MSRP!)
```

Without normalizing for the exact payment rail, buyers pay *more* than official store MSRP while assuming they got a discount.

### Core Formulas

```text
checkoutFeeUsd        = round2(listedPriceUsd * (feePercent / 100) + feeFixedUsd)
trueTotalUsd          = round2(listedPriceUsd + checkoutFeeUsd)
savedVsOfficialUsd    = round2(officialPriceUsd - trueTotalUsd)
savedVsOfficialPct    = (savedVsOfficialUsd / officialPriceUsd) * 100

// First-time 2x bonus (e.g., HoYoverse / Kuro games): doubles base units, replacing standard repeat bonus
effectiveUnits        = firstTimeDouble && firstTimeDoubleEligible
                          ? currencyUnits * 2 + extraPlatformBonusUnits
                          : currencyUnits + standardBonusUnits + extraPlatformBonusUnits
costPer100UnitsUsd    = (trueTotalUsd / effectiveUnits) * 100
```

### Strict UID-Only Security Rules
`validateUidOnlyCompliance()` enforces a zero-password-sharing policy:
- Any checkout requesting an account password, email/SSO credentials, 2FA/OTP code, session cookie, or VPN/shared-account handover immediately fails with `compliant: false` and `riskLevel: "critical"`.
- Only non-login fulfillment rails are approved: `Official Store Direct`, `UID Direct Top-Up`, `Official Gift Code`, `Authorized Pin`, and `Marketplace Key`.

## Quick Start

Requires Node.js `>=22.6` (native TypeScript execution) or Bun / Deno / `tsx`. Zero dependencies.

```bash
node examples/demo.ts
```

## Usage Example

```ts
import {
  calculateTrueCheckoutCost,
  comparePaymentRailsForOffer,
  computePackComparison,
  getGameCatalogEntry,
  getPlatformProfile,
  validateUidOnlyCompliance,
} from "./src/index.ts";

// 1. Compare Genshin Impact 6,480 Genesis Crystals on Card with first-time 2x bonus
const genshin = getGameCatalogEntry("genshin-impact")!;
const pack6480 = genshin.packs.find((p) => p.currencyUnits === 6480)!;
const rows = computePackComparison({
  game: genshin,
  pack: pack6480,
  paymentMethod: "card",
  firstTimeDouble: true,
});
console.log(rows[0].platform.name, rows[0].trueTotalUsd, rows[0].effectiveCostPer100Units);

// 2. Expose Steam $50 gift card surcharge drift across Card, PayPal, Apple Pay, Razer Gold
const steam = getGameCatalogEntry("steam")!;
const steam50 = steam.packs.find((p) => p.id === "steam-50")!;
const eneba = getPlatformProfile("eneba")!;
const enebaOffer = steam50.offers.find((o) => o.platformSlug === "eneba")!;
console.table(
  comparePaymentRailsForOffer({
    game: steam,
    pack: steam50,
    offer: enebaOffer,
    platform: eneba,
  })
);

// 3. Standalone formula for any custom offer
const quote = calculateTrueCheckoutCost({
  listedPriceUsd: 82.99,
  officialPriceUsd: 99.99,
  feeSchedule: { percent: 5.8, fixedUsd: 0.5, supported: true },
  currencyUnits: 10_000_000,
  unitBasis: 1_000_000,
});
console.log(quote.trueTotalUsd, quote.savedVsOfficialUsd, quote.exceedsOfficial);

// 4. Audit a checkout flow for strict UID-only safety
const audit = validateUidOnlyCompliance({
  deliveryMethod: "UID Direct Top-Up",
  playerUid: "601234567",
  platformSlug: "codashop",
});
console.log(audit);
```

## Live Checkout Comparisons & Audits

- True-Cost Top-Up Comparison Engine: [topupchart.com](https://topupchart.com/)
- Genshin Impact Genesis Crystals Audit: [topupchart.com/games/genshin-impact](https://topupchart.com/games/genshin-impact)
- GTA Online Shark Cards True-Cost Matrix: [topupchart.com/games/gta-online](https://topupchart.com/games/gta-online)
- Marvel Rivals Lattices UID Top-Up Rates: [topupchart.com/games/marvel-rivals](https://topupchart.com/games/marvel-rivals)
- Digital Gift Cards (Steam, PSN, Xbox, eShop): [topupchart.com/gift-cards](https://topupchart.com/gift-cards)
- Audited Top-Up Platforms & Fee Schedules: [topupchart.com/platforms](https://topupchart.com/platforms)
- Head-to-Head Safety & Fee Audit (LootBar vs. Codashop): [topupchart.com/compare/lootbar-vs-codashop](https://topupchart.com/compare/lootbar-vs-codashop)
- Checkout Fee & UID-Safety Methodology: [topupchart.com/methodology](https://topupchart.com/methodology)

## License

MIT © 2026 usoftglobal
