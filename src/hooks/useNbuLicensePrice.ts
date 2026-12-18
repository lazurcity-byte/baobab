import { useEffect, useState } from 'react';

export const LICENSE_USD_PRICE = 12.5;
const FALLBACK_USD_RATE = 45.2542;
const CACHE_STORAGE_KEY = 'baobab_nbu_usd_rate_v1';

interface NbuExchangeItem {
  rate?: number;
  exchangedate?: string;
}

export interface NbuLicensePrice {
  usdPrice: number;
  uahPrice: number;
  rate: number;
  exchangeDate: string;
}

function getKyivDateParts(): { yyyymmdd: string; ddmmyyyy: string } {
  const now = new Date();
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Kyiv',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const parts = formatter.formatToParts(now);
    const year = parts.find((p) => p.type === 'year')?.value ?? String(now.getFullYear());
    const month =
      parts.find((p) => p.type === 'month')?.value ??
      String(now.getMonth() + 1).padStart(2, '0');
    const day =
      parts.find((p) => p.type === 'day')?.value ?? String(now.getDate()).padStart(2, '0');
    return {
      yyyymmdd: `${year}${month}${day}`,
      ddmmyyyy: `${day}.${month}.${year}`,
    };
  } catch {
    const year = String(now.getFullYear());
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return {
      yyyymmdd: `${year}${month}${day}`,
      ddmmyyyy: `${day}.${month}.${year}`,
    };
  }
}

function computePrice(rate: number, exchangeDate: string): NbuLicensePrice {
  return {
    usdPrice: LICENSE_USD_PRICE,
    uahPrice: Math.round(LICENSE_USD_PRICE * rate),
    rate,
    exchangeDate,
  };
}

function readCachedRate(todayKey: string): NbuLicensePrice | null {
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      dateKey?: string;
      rate?: number;
      exchangeDate?: string;
    };
    if (
      parsed.dateKey === todayKey &&
      typeof parsed.rate === 'number' &&
      parsed.rate > 0 &&
      typeof parsed.exchangeDate === 'string'
    ) {
      return computePrice(parsed.rate, parsed.exchangeDate);
    }
  } catch {
    // Ignore storage read failures
  }
  return null;
}

function writeCachedRate(todayKey: string, rate: number, exchangeDate: string): void {
  try {
    window.localStorage.setItem(
      CACHE_STORAGE_KEY,
      JSON.stringify({ dateKey: todayKey, rate, exchangeDate })
    );
  } catch {
    // Ignore storage write failures
  }
}

let inFlightPromise: Promise<NbuLicensePrice | null> | null = null;
let memoryCache: { dateKey: string; data: NbuLicensePrice } | null = null;

async function fetchNbuUsdRate(todayKey: string): Promise<NbuLicensePrice | null> {
  if (memoryCache?.dateKey === todayKey) {
    return memoryCache.data;
  }

  const stored = readCachedRate(todayKey);
  if (stored) {
    memoryCache = { dateKey: todayKey, data: stored };
    return stored;
  }

  if (!inFlightPromise) {
    inFlightPromise = (async () => {
      const urls = [
        `https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&date=${todayKey}&json`,
        'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?valcode=USD&json',
      ];

      for (const url of urls) {
        try {
          const response = await fetch(url);
          if (!response.ok) continue;
          const payload = (await response.json()) as NbuExchangeItem[];
          const entry = Array.isArray(payload) ? payload[0] : undefined;
          if (entry && typeof entry.rate === 'number' && entry.rate > 0) {
            const exchangeDate =
              typeof entry.exchangedate === 'string' && entry.exchangedate
                ? entry.exchangedate
                : getKyivDateParts().ddmmyyyy;
            const computed = computePrice(entry.rate, exchangeDate);
            memoryCache = { dateKey: todayKey, data: computed };
            writeCachedRate(todayKey, entry.rate, exchangeDate);
            return computed;
          }
        } catch {
          // Try next endpoint or fall back
        }
      }
      return null;
    })().finally(() => {
      inFlightPromise = null;
    });
  }

  return inFlightPromise;
}

export function useNbuLicensePrice(): NbuLicensePrice {
  const { yyyymmdd, ddmmyyyy } = getKyivDateParts();

  const [priceData, setPriceData] = useState<NbuLicensePrice>(() => {
    if (memoryCache?.dateKey === yyyymmdd) {
      return memoryCache.data;
    }
    const stored = typeof window !== 'undefined' ? readCachedRate(yyyymmdd) : null;
    if (stored) {
      memoryCache = { dateKey: yyyymmdd, data: stored };
      return stored;
    }
    return computePrice(FALLBACK_USD_RATE, ddmmyyyy);
  });

  useEffect(() => {
    let active = true;
    fetchNbuUsdRate(yyyymmdd).then((result) => {
      if (active && result) {
        setPriceData(result);
      }
    });
    return () => {
      active = false;
    };
  }, [yyyymmdd]);

  return priceData;
}
