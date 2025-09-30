"use client";

import { useEffect, useState } from "react";
import { getFlagUrl } from "../utils/getFlagUrl";

interface Brand {
  Brand: string;
  Country: string;
  Contributor?: string;
}

interface BrandItemProps {
  brand: Brand;
  showToast: (message: string) => void;
}

export default function BrandItem({ brand, showToast }: BrandItemProps) {
  const [flagUrl, setFlagUrl] = useState<string>("https://flagcdn.com/un.svg");

  useEffect(() => {
    let isMounted = true;

    async function loadFlag() {
      const url = await getFlagUrl(brand.Country.trim()); // ✅ trim spaces
      if (isMounted) setFlagUrl(url);
    }

    loadFlag();
    return () => {
      isMounted = false;
    };
  }, [brand.Country]);

  return (
    <div className="brand-item">
      <img src={flagUrl} alt={brand.Country} />
      {brand.Brand} ({brand.Country})
      {brand.Contributor &&
        brand.Contributor.trim().toLowerCase() !== "admin" && (
          <span
            className="contributor-star"
            data-tooltip={`Contributed by ${brand.Contributor}`}
            onClick={(e) => {
              if (window.innerWidth < 768) {
                e.stopPropagation();
                showToast(`⭐ Contributed by ${brand.Contributor}`);
              }
            }}
          >
            ★
          </span>
        )}
    </div>
  );
}

