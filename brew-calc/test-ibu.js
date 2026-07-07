// Test IBU formula with corrected math

function calcU(og, tMin) {
  return 1.65 * Math.pow(0.000125, og - 1) * (1 - Math.exp(-0.04 * tMin)) / 4.15;
}

function calcIbu(og, volL, aaPct, weightG, tMin) {
  const U = calcU(og, tMin);
  return (aaPct / 100 * weightG * U * 1000) / volL;
}

console.log('=== Formula Verification ===\n');

// Reference: 30g of 6.5% AA, 60min, 20L, 1.050 -> ~25.3 IBU
const r = calcIbu(1.050, 20, 6.5, 30, 60);
console.log(`Reference: 30g 6.5%AA, 60min, 20L, 1.050`);
console.log(`  IBU = ${r.toFixed(1)} (expected ~25.3)`);
console.log(`  U = ${calcU(1.050, 60).toFixed(4)}`);

// App defaults: 1.045, 5L, 5%, 10g, 60min
const r2 = calcIbu(1.045, 5, 5, 10, 60);
console.log(`\nApp defaults: 10g 5%AA, 60min, 5L, 1.045`);
console.log(`  IBU = ${r2.toFixed(1)}`);

// Tinseth reference: 28g 5%AA, 60min, 19L, 1.050
const r3 = calcIbu(1.050, 19, 5, 28, 60);
console.log(`\nTinseth ref: 28g 5%AA, 60min, 19L, 1.050`);
console.log(`  IBU = ${r3.toFixed(1)} (expected ~17-27 depending on formula variant)`);

// Whirlpool test: 1.045, 5L, 5%, 20g, 20min, 90°C
const Uwp = calcU(1.045, 20);
const ibuWp = (5/100 * 20 * Uwp * 0.5 * 1000) / 5;
console.log(`\nWhirlpool 90°C: 20g 5%AA, 20min, 5L, 1.045`);
console.log(`  IBU = ${ibuWp.toFixed(1)}`);

// OG and Malt calculation
function calcOg(maltG, volL, eff) {
  return 1 + (0.3 * (maltG/1000) * eff) / volL;
}
function calcMalt(og, volL, eff) {
  return Math.round(((og - 1) * volL) / (0.3 * eff) * 1000);
}

console.log(`\n=== OG/Malt verification ===`);
console.log(`Malt 1000g, V=5L, eff=75% => OG = ${calcOg(1000, 5, 0.75).toFixed(3)}`);
console.log(`OG 1.045, V=5L, eff=75% => Malt = ${calcMalt(1.045, 5, 0.75)}g`);
console.log(`Malt 4444g, V=20L, eff=75% => OG = ${calcOg(4444, 20, 0.75).toFixed(3)}`);

// Multiple hop additions
console.log(`\n=== Multiple additions example ===`);
const hops = [
  { aa: 10, g: 15, t: 60 },  // bittering
  { aa: 5, g: 10, t: 15 },   // flavour
  { aa: 8, g: 20, t: 5 },    // aroma (whirlpool 90°C)
];
let totalIbu = 0;
for (const h of hops) {
  const ibu = calcIbu(1.050, 20, h.aa, h.g, h.t);
  console.log(`  ${h.g}g @ ${h.aa}% for ${h.t}min: ${ibu.toFixed(1)} IBU`);
  totalIbu += ibu;
}
console.log(`  Total: ${totalIbu.toFixed(1)} IBU`);