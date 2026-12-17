import { normalizeArabic } from './normalize-arabic.js';

const SYNONYM_GROUPS: string[][] = [
  ['هاتف', 'هواتف', 'جوال', 'موبايل', 'موبايلات', 'تلفون', 'mobile', 'phone'],
  ['سماعة', 'سماعات', 'هيدفون', 'headphones', 'earphones'],
  ['حذاء', 'أحذية', 'جزمة', 'كندرة', 'shoes'],
  ['لعبة', 'ألعاب', 'toys'],
  ['اكسسوارات', 'ملحقات', 'accessories'],
];

const synonymMap: Map<string, Set<string>> = new Map();

for (const group of SYNONYM_GROUPS) {
  const normalizedGroup = group.map((synonym) => normalizeArabic(synonym));
  for (const synonym of normalizedGroup) {
    if (!synonymMap.has(synonym)) {
      synonymMap.set(synonym, new Set());
    }
    for (const otherSynonym of normalizedGroup) {
      synonymMap.get(synonym)?.add(otherSynonym);
    }
  }
}

export function expandQuery(query: string): string[] {
  const normalizedQuery = normalizeArabic(query);
  const synonyms = synonymMap.get(normalizedQuery);
  return synonyms ? Array.from(synonyms) : [normalizedQuery];
}
