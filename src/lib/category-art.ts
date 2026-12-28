import { normalizeSearch } from "@/lib/search";

export const ALL_CATEGORIES = "همه محصولات";

/** Each category uses its own dedicated equipment artwork already stored in the repository. */
export function categoryArt(name: string): string {
  const n = normalizeSearch(name);
  const has = (re: RegExp) => re.test(n);
  if (name === ALL_CATEGORIES) return "p-totalstation";
  if (has(/توتال|دوربین/)) return "p-totalstation";
  if (has(/تئودولیت|تیودولیت/)) return "p-totalstation";
  if (has(/ترازیاب|نیوو|level/)) return "p-rotary";
  if (has(/سهپایه|پایه/)) return "p-tripod";
  if (has(/شاخص|جالون|شاقول|منشور/)) return "p-handheld";
  if (has(/متر\\s*چرخدار|چرخدار/)) return "p-handheld";
  if (has(/متر\\s*لیزری|اندازه\\s*گیری/)) return "i-compass";
  if (has(/gnss|gps|جیپیاس|گیرنده|ماهواره|ژئودز/)) return "p-gnss";
  if (has(/بیسیم|رادیو|کنترلر|دستی/)) return "p-handheld";
  if (has(/خطتراز|لیزری/)) return "p-rotary";
  if (has(/هدف|تارگت/)) return "i-target";
  if (has(/پهپاد|drone/)) return "p-drone";
  if (has(/کیف|باتری|شارژ|جعبه/)) return "i-case";
  return "p-totalstation";
}
