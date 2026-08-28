import cc from "currency-codes";
import type { CurrencyCode } from "./types";

export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  popular: boolean;
}

/** Popular currencies shown at the top of the dropdown */
const POPULAR_CODES = [
  "USD", "EUR", "GBP", "INR", "AUD", "CAD", "JPY", "CNY",
  "CHF", "SGD", "AED", "SAR", "BRL", "MXN", "ZAR", "NZD",
];

/** Map currency codes to their symbols */
const SYMBOL_MAP: Record<string, string> = {
  USD: "$", EUR: "€", GBP: "£", INR: "₹", JPY: "¥", CNY: "¥",
  AUD: "A$", CAD: "C$", NZD: "NZ$", HKD: "HK$", SGD: "S$",
  CHF: "CHF", BRL: "R$", ZAR: "R", AED: "د.إ", SAR: "﷼",
  KRW: "₩", THB: "฿", MYR: "RM", PHP: "₱", IDR: "Rp",
  TRY: "₺", PLN: "zł", SEK: "kr", NOK: "kr", DKK: "kr",
  MXN: "MX$", CZK: "Kč", HUF: "Ft", NGN: "₦", KES: "KSh",
  EGP: "E£", VND: "₫", RUB: "₽", UAH: "₴", CLP: "CL$",
  COP: "COL$", PEN: "S/.", ARS: "AR$", TWD: "NT$", ILS: "₪",
  PKR: "₨", BDT: "৳", LKR: "Rs", NPR: "रू", MMK: "K",
  GHS: "GH₵", TZS: "TSh", UGX: "USh", XOF: "CFA", XAF: "FCFA",
};

/** Map currency codes to appropriate locales for formatting */
const LOCALE_MAP: Record<string, string> = {
  USD: "en-US", EUR: "de-DE", GBP: "en-GB", INR: "en-IN",
  JPY: "ja-JP", CNY: "zh-CN", AUD: "en-AU", CAD: "en-CA",
  CHF: "de-CH", SGD: "en-SG", BRL: "pt-BR", MXN: "es-MX",
  ZAR: "en-ZA", KRW: "ko-KR", THB: "th-TH", MYR: "ms-MY",
  IDR: "id-ID", TRY: "tr-TR", PLN: "pl-PL", SEK: "sv-SE",
  NOK: "nb-NO", DKK: "da-DK", CZK: "cs-CZ", HUF: "hu-HU",
  RUB: "ru-RU", NZD: "en-NZ", HKD: "en-HK", TWD: "zh-TW",
  ILS: "he-IL", AED: "ar-AE", SAR: "ar-SA", EGP: "ar-EG",
  PKR: "en-PK", BDT: "bn-BD", VND: "vi-VN", PHP: "en-PH",
  NGN: "en-NG", KES: "en-KE", GHS: "en-GH",
};

/**
 * Get all available currencies from the currency-codes package,
 * enriched with symbols and popularity flags.
 */
export function getAllCurrencies(): CurrencyInfo[] {
  const allCodes = cc.codes();
  const seen = new Set<string>();
  const currencies: CurrencyInfo[] = [];

  for (const code of allCodes) {
    if (seen.has(code)) continue;
    seen.add(code);

    const data = cc.code(code);
    if (!data) continue;

    currencies.push({
      code,
      name: data.currency,
      symbol: SYMBOL_MAP[code] || code,
      popular: POPULAR_CODES.includes(code),
    });
  }

  // Sort: popular first (in POPULAR_CODES order), then alphabetically by code
  return currencies.sort((a, b) => {
    if (a.popular && !b.popular) return -1;
    if (!a.popular && b.popular) return 1;
    if (a.popular && b.popular) {
      return POPULAR_CODES.indexOf(a.code) - POPULAR_CODES.indexOf(b.code);
    }
    return a.code.localeCompare(b.code);
  });
}

/** Cached list */
let _cachedCurrencies: CurrencyInfo[] | null = null;
export function getCurrencies(): CurrencyInfo[] {
  if (!_cachedCurrencies) {
    _cachedCurrencies = getAllCurrencies();
  }
  return _cachedCurrencies;
}

export function getCurrencySymbol(code: CurrencyCode): string {
  return SYMBOL_MAP[code] || code;
}

function getLocale(currency: CurrencyCode): string {
  return LOCALE_MAP[currency] || "en-US";
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const locale = getLocale(currency);

  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    const symbol = getCurrencySymbol(currency);
    return `${symbol}${amount.toFixed(2)}`;
  }
}

export function formatDate(dateString: string): string {
  if (!dateString) return "";
  const date = new Date(dateString + "T00:00:00");
  if (Number.isNaN(date.getTime())) return dateString;

  // Use browser's locale for date formatting (worldwide friendly)
  try {
    return date.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }
}
