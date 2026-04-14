type IFruit = {
  fruitId: number;
  fruitName: string;
  fruitType: "IMPORT" | "LOCAL";
  stock: number;
};

const fruits: IFruit[] = [
  { fruitId: 1, fruitName: "Apel", fruitType: "IMPORT", stock: 10 },
  { fruitId: 2, fruitName: "Kurma", fruitType: "IMPORT", stock: 20 },
  { fruitId: 3, fruitName: "apel", fruitType: "IMPORT", stock: 50 },
  { fruitId: 4, fruitName: "Manggis", fruitType: "LOCAL", stock: 100 },
  { fruitId: 5, fruitName: "Jeruk Bali", fruitType: "LOCAL", stock: 10 },
  { fruitId: 5, fruitName: "KURMA", fruitType: "IMPORT", stock: 20 },
  { fruitId: 5, fruitName: "Salak", fruitType: "LOCAL", stock: 150 },
];

type PipelineResult = {
  uniqueNames: string[];
  groupedByType: Record<string, string[]>;
  stockByType: Record<string, number>;
  duplicateIds: number[];
  duplicateNames: string[][];
};

function analyzeFruits(fruits: IFruit[]): PipelineResult {
  type Accumulator = {
    seenNames: Set<string>;
    uniqueNames: string[];
    groupedByType: Record<string, Set<string>>;
    stockByType: Record<string, number>;
    idCount: Record<number, number>;
    nameCount: Record<string, string[]>;
  };

  const acc = fruits.reduce<Accumulator>(
    (acc, fruit) => {
      const normalizedName = fruit.fruitName.toLowerCase();

      if (!acc.seenNames.has(normalizedName)) {
        acc.seenNames.add(normalizedName);
        acc.uniqueNames.push(fruit.fruitName);
      }

      if (!acc.groupedByType[fruit.fruitType]) {
        acc.groupedByType[fruit.fruitType] = new Set();
      }
      acc.groupedByType[fruit.fruitType].add(normalizedName);

      acc.stockByType[fruit.fruitType] =
        (acc.stockByType[fruit.fruitType] ?? 0) + fruit.stock;

      acc.idCount[fruit.fruitId] = (acc.idCount[fruit.fruitId] ?? 0) + 1;

      if (!acc.nameCount[normalizedName]) acc.nameCount[normalizedName] = [];
      acc.nameCount[normalizedName].push(fruit.fruitName);

      return acc;
    },
    {
      seenNames: new Set(),
      uniqueNames: [],
      groupedByType: {},
      stockByType: {},
      idCount: {},
      nameCount: {},
    }
  );

  const groupedByType = Object.fromEntries(
    Object.entries(acc.groupedByType).map(([type, set]) => [
      type,
      Array.from(set),
    ])
  );

  const duplicateIds = Object.entries(acc.idCount)
    .filter(([, count]) => count > 1)
    .map(([id]) => Number(id));

  const duplicateNames = Object.values(acc.nameCount).filter(
    (names) => names.length > 1
  );

  return {
    uniqueNames: acc.uniqueNames,
    groupedByType,
    stockByType: acc.stockByType,
    duplicateIds,
    duplicateNames,
  };
}

const result = analyzeFruits(fruits);

console.log("=".repeat(60));
console.log("CASE 1 (Single-pass O(n) pipeline)");
console.log("=".repeat(60));

console.log("\n[No.1] Buah yang dimiliki Andi:");
console.log(result.uniqueNames);

console.log("\n[No.2] Jumlah wadah:", Object.keys(result.groupedByType).length);
for (const [type, names] of Object.entries(result.groupedByType)) {
  console.log(`  Wadah ${type}:`, names);
}

console.log("\n[No.3] Total stock per wadah:");
for (const [type, total] of Object.entries(result.stockByType)) {
  console.log(`  ${type}: ${total}`);
}

console.log("\n[No.4] Komentar terkait data:");
if (result.duplicateIds.length > 0) {
  console.log(
    `  1. Duplikasi fruitId ditemukan: [${result.duplicateIds.join(", ")}]. fruitId seharusnya bersifat unik sebagai identifier.`
  );
}
if (result.duplicateNames.length > 0) {
  const formatted = result.duplicateNames
    .map((n) => `[${n.join(", ")}]`)
    .join(" dan ");
  console.log(
    `  2. Nama buah duplikat dengan kapitalisasi berbeda: ${formatted}. Disarankan normalisasi nama sebelum menyimpan data.`
  );
}