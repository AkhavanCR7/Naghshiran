import { normalizeSearch } from "@/lib/search";

export const ALL_CATEGORIES = "همه محصولات";

/** Dedicated, transparent product cut-outs for each real equipment category. */
export function categoryArt(name: string): string {
  const n = normalizeSearch(name);
  const has = (re: RegExp) => re.test(n);
  if (name === ALL_CATEGORIES) return "category-totalstation";
  if (has(/توتال|دوربین/)) return "category-totalstation";
  if (has(/تئودولیت|تیودولیت/)) return "category-theodolite";
  if (has(/ترازیاب|نیوو|level/)) return "category-level";
  if (has(/سهپایه|پایه/)) return "category-tripod";
  if (has(/شاخص|جالون|شاقول|منشور/)) return "category-staff-prism";
  if (has(/مترچرخدار|چرخدار/)) return "category-wheel-meter";
  if (has(/مترلیزری|اندازهگیری/)) return "category-laser-distance";
  if (has(/gnss|gps|جیپیاس|گیرنده|ماهواره|ژئودز/)) return "category-gnss";
  if (has(/بیسیم|رادیو|کنترلر|دستی/)) return "category-radio";
  if (has(/خطتراز|لیزری/)) return "category-laser-level";
  if (has(/هدف|تارگت/)) return "category-target";
  if (has(/پهپاد|drone/)) return "p-drone";
  if (has(/کیف|باتری|شارژ|جعبه/)) return "i-case";
  return "category-totalstation";
}
