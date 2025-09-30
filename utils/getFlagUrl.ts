// utils/getFlagUrl.ts
const specialCountryMap: Record<string, string> = {
  "US": "US",
  "United States": "US",
  "USA": "US",
  "UK": "GB",
  "United Kingdom": "GB",
  "England": "GB",
  "Scotland": "GB",
  "Wales": "GB",
  "Sweden": "SE",
  "Switzerland": "CH",
  "Spain": "ES",
  "Hong Kong": "HK",
  "Hongkong": "HK",
  "South Korea": "KR",
  "Korea": "KR",
  "Russia": "RU",
  "China": "CN",
  "South Africa": "ZA",
  "UAE": "AE",
  "United Arab Emirates": "AE",
};

const countryCache: Record<string, string> = {};

function normalizeName(name: string): string {
  return name.trim().toLowerCase();
}

export async function getCountryCode(countryName: string): Promise<string | null> {
  if (!countryName) return null;

  const normalized = normalizeName(countryName);

  if (countryCache[normalized]) return countryCache[normalized];

  // Special cases
  const found = Object.keys(specialCountryMap).find(
    (key) => normalizeName(key) === normalized
  );
  if (found) {
    countryCache[normalized] = specialCountryMap[found];
    return specialCountryMap[found];
  }

  // API fallback
  try {
    const res = await fetch(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fields=cca2`
    );
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    const code = data[0]?.cca2 || null;
    if (code) {
      countryCache[normalized] = code;
      return code;
    }
  } catch (err) {
    console.warn("Could not fetch ISO code for", countryName, err);
  }

  return null;
}

export async function getFlagUrl(countryName: string): Promise<string> {
  const code = await getCountryCode(countryName);
  return code
    ? `https://flagcdn.com/${code.toLowerCase()}.svg`
    : "https://flagcdn.com/un.svg";
}
