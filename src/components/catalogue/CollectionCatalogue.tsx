"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Product, WeightBucket } from "@/lib/cms/types";
import type { Messages } from "@/lib/i18n/messages";
import { ProductCard } from "./ProductCard";

interface CollectionCatalogueProps {
  products: Product[];
  locale: Locale;
  messages: Messages["collections"];
  whatsappNumber: string;
}

const WEIGHT_BUCKETS: WeightBucket[] = [
  "under-5g",
  "5-15g",
  "15-30g",
  "30g-plus",
];

export function CollectionCatalogue({
  products,
  locale,
  messages,
  whatsappNumber,
}: CollectionCatalogueProps) {
  const [selectedPurity, setSelectedPurity] = useState<string>("all");
  const [selectedWeight, setSelectedWeight] = useState<string>("all");

  const purities = useMemo(
    () => Array.from(new Set(products.map((p) => p.purity))),
    [products]
  );

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchPurity =
        selectedPurity === "all" || p.purity === selectedPurity;
      const matchWeight =
        selectedWeight === "all" || p.weightBucket === selectedWeight;
      return matchPurity && matchWeight;
    });
  }, [products, selectedPurity, selectedWeight]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="mb-8 flex flex-col gap-4 rounded-[16px] border border-[#B48CCC]/50 bg-[#2D1545] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <label
            htmlFor="purity-filter"
            className="inline-flex items-center gap-1.5 font-label text-xs font-semibold uppercase tracking-[0.1em] text-[#F4CC6C]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{messages.filterPurity}:</span>
          </label>
          <select
            id="purity-filter"
            value={selectedPurity}
            onChange={(e) => setSelectedPurity(e.target.value)}
            className="focus-gold min-h-[40px] rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-1.5 text-sm text-[#F4E4FC]"
          >
            <option value="all">{messages.allOption}</option>
            {purities.map((purity) => (
              <option key={purity} value={purity}>
                {purity}
              </option>
            ))}
          </select>

          <label
            htmlFor="weight-filter"
            className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-[#F4CC6C] sm:ml-4"
          >
            {messages.filterWeight}:
          </label>
          <select
            id="weight-filter"
            value={selectedWeight}
            onChange={(e) => setSelectedWeight(e.target.value)}
            className="focus-gold min-h-[40px] rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-1.5 text-sm text-[#F4E4FC]"
          >
            <option value="all">{messages.allOption}</option>
            {WEIGHT_BUCKETS.map((bucket) => (
              <option key={bucket} value={bucket}>
                {messages.weightBuckets[bucket]}
              </option>
            ))}
          </select>
        </div>

        <p className="text-xs text-[#F4E4FC]/80">{messages.noPriceNote}</p>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[16px] border border-[#B48CCC]/50 bg-[#2D1545] p-8 text-center text-[#F4E4FC]">
          {messages.emptyState}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              locale={locale}
              enquireLabel={messages.enquireWhatsapp}
              weightLabel={messages.weightLabel}
              whatsappNumber={whatsappNumber}
            />
          ))}
        </div>
      )}
    </div>
  );
}
