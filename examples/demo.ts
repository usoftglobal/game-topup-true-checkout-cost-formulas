import {
  BENCHMARK_GAMES,
  TOPUP_PLATFORMS,
  comparePaymentRailsForOffer,
  computePackComparison,
  formatPct,
  formatSignedUsd,
  formatUsd,
  getGameCatalogEntry,
  getPlatformProfile,
  validateUidOnlyCompliance,
} from "../src/index.ts";

console.log("=== Game Top-Up & Digital Gift Card True Checkout Cost Demo ===");
console.log(
  `Loaded ${TOPUP_PLATFORMS.length} audited platforms and ${BENCHMARK_GAMES.length} games / digital gift cards.\n`
);

// 1) Genshin Impact: 6,480 Genesis Crystals — Repeat vs. First-Time 2x Bonus
const genshin = getGameCatalogEntry("genshin-impact")!;
const genshin6480 = genshin.packs.find((p) => p.currencyUnits === 6480)!;
console.log(`1) ${genshin.name} — ${genshin6480.label} (Official MSRP ${formatUsd(genshin6480.officialPriceUsd)})`);
console.log("   A) Repeat Purchase via Card (8,080 effective Genesis Crystals):");
for (const row of computePackComparison({
  game: genshin,
  pack: genshin6480,
  paymentMethod: "card",
  firstTimeDouble: false,
})) {
  console.log(
    `      ${row.platform.name.padEnd(16)} | Listed ${formatUsd(row.listedPriceUsd).padStart(6)} + Fee ${formatUsd(row.checkoutFeeUsd).padStart(5)} = True ${formatUsd(row.trueTotalUsd).padStart(6)} | Save ${formatSignedUsd(row.savedVsOfficialUsd).padStart(7)} (${formatPct(row.savedVsOfficialPct).padStart(5)}) | ${formatUsd(row.effectiveCostPer100Units)}/100`
  );
}
console.log("   B) First-Time 2x Top-Up Bonus via Card (12,960 effective Genesis Crystals):");
const bestFirstTime = computePackComparison({
  game: genshin,
  pack: genshin6480,
  paymentMethod: "card",
  firstTimeDouble: true,
})[0];
console.log(
  `      Best offer: ${bestFirstTime.platform.name} -> ${formatUsd(bestFirstTime.trueTotalUsd)} for ${bestFirstTime.effectiveUnits.toLocaleString("en-US")} crystals (${formatUsd(bestFirstTime.effectiveCostPer100Units)} per 100 units vs. ${formatUsd((genshin6480.officialPriceUsd / 12960) * 100)} official 2x rate)`
);

// 2) GTA Online: Megalodon Shark Card — Payment Rail Surcharge Audit (Eneba & G2A)
const gta = getGameCatalogEntry("gta-online")!;
const megalodon = gta.packs.find((p) => p.id === "megalodon-shark")!;
console.log(`\n2) ${gta.name} — ${megalodon.label} (Official MSRP ${formatUsd(megalodon.officialPriceUsd)})`);
for (const method of ["card", "paypal"] as const) {
  console.log(`   Checkout via ${method.toUpperCase()}:`);
  for (const row of computePackComparison({
    game: gta,
    pack: megalodon,
    paymentMethod: method,
  })) {
    console.log(
      `      ${row.platform.name.padEnd(16)} | Listed ${formatUsd(row.listedPriceUsd).padStart(6)} + Fee ${formatUsd(row.checkoutFeeUsd).padStart(5)} = True ${formatUsd(row.trueTotalUsd).padStart(6)} | Net vs MSRP ${formatSignedUsd(row.savedVsOfficialUsd).padStart(7)} (${formatPct(row.savedVsOfficialPct).padStart(5)})`
    );
  }
}

// 3) Marvel Rivals: 5,680 Lattices — UID Direct Top-Up Across Payment Rails
const rivals = getGameCatalogEntry("marvel-rivals")!;
const rivals5680 = rivals.packs.find((p) => p.currencyUnits === 5680)!;
console.log(`\n3) ${rivals.name} — ${rivals5680.label} (Official MSRP ${formatUsd(rivals5680.officialPriceUsd)}) via PayPal`);
for (const row of computePackComparison({
  game: rivals,
  pack: rivals5680,
  paymentMethod: "paypal",
})) {
  const rebateNote =
    row.razerSilverValueUsd > 0 ? ` (+${formatUsd(row.razerSilverValueUsd)} Razer Silver)` : "";
  console.log(
    `      ${row.platform.name.padEnd(16)} | Listed ${formatUsd(row.listedPriceUsd).padStart(6)} + Fee ${formatUsd(row.checkoutFeeUsd).padStart(5)} = True ${formatUsd(row.trueTotalUsd).padStart(6)} | ${formatUsd(row.effectiveCostPer100Units)}/100${rebateNote}`
  );
}

// 4) Steam Wallet Gift Cards ($50) — Sticker Discount Trap Exposed
const steam = getGameCatalogEntry("steam")!;
const steam50 = steam.packs.find((p) => p.id === "steam-50")!;
const enebaPlatform = getPlatformProfile("eneba")!;
const enebaSteamOffer = steam50.offers.find((o) => o.platformSlug === "eneba")!;
console.log(`\n4) ${steam.name} — ${steam50.label} (Sticker Trap Demo on Eneba: Listed ${formatUsd(enebaSteamOffer.listedPriceUsd)} vs MSRP $50.00)`);
for (const rail of comparePaymentRailsForOffer({
  game: steam,
  pack: steam50,
  offer: enebaSteamOffer,
  platform: enebaPlatform,
})) {
  if (!rail.supported) {
    console.log(`      ${rail.paymentLabel.padEnd(10)} | Not supported`);
    continue;
  }
  const trapFlag = rail.exceedsOfficial ? "  <-- EXCEEDS OFFICIAL MSRP!" : "";
  console.log(
    `      ${rail.paymentLabel.padEnd(10)} | Fee ${rail.feePercent}% + ${formatUsd(rail.feeFixedUsd)} = ${formatUsd(rail.checkoutFeeUsd).padStart(5)} | True Total ${formatUsd(rail.trueTotalUsd).padStart(6)} | Net ${formatSignedUsd(rail.savedVsOfficialUsd).padStart(7)}${trapFlag}`
  );
}

// 5) Strict UID-Only & Zero-Password-Sharing Safety Validator
console.log("\n5) UID-Only & Zero-Password-Sharing Compliance Audit");
const safeCheck = validateUidOnlyCompliance({
  deliveryMethod: "UID Direct Top-Up",
  playerUid: "601234567",
  platformSlug: "codashop",
});
const unsafeCheck = validateUidOnlyCompliance({
  deliveryMethod: "Account Login Top-Up",
  playerUid: "player@example.com",
  requestsAccountPassword: true,
  requestsTwoFactorCode: true,
});
console.log("   Safe UID flow  :", JSON.stringify(safeCheck));
console.log("   Unsafe flow    :", JSON.stringify(unsafeCheck));
