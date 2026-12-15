"use client";

import { useState } from "react";
import type { CmsSnapshot, CollectionSlug, WeightBucket } from "@/lib/cms/types";

interface StaffCmsConsoleProps {
  initialSnapshot: CmsSnapshot;
}

export function StaffCmsConsole({ initialSnapshot }: StaffCmsConsoleProps) {
  const [snapshot, setSnapshot] = useState<CmsSnapshot>(initialSnapshot);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Daily Rate State (F8)
  const [rateVisible, setRateVisible] = useState(snapshot.goldRate.isVisible);
  const [rate24k, setRate24k] = useState(snapshot.goldRate.rate24kPer10g);
  const [rate22k, setRate22k] = useState(snapshot.goldRate.rate22kPer10g);
  const [rate18k, setRate18k] = useState(snapshot.goldRate.rate18kPer10g ?? 0);
  const [silver1kg, setSilver1kg] = useState(
    snapshot.goldRate.silverRatePerKg ?? 0
  );

  // Add Product State (F10)
  const [sku, setSku] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [nameMr, setNameMr] = useState("");
  const [collectionSlug, setCollectionSlug] = useState<CollectionSlug>("gold");
  const [purity, setPurity] = useState("22K (916) Hallmarked");
  const [weightRange, setWeightRange] = useState("10g – 14g");
  const [weightBucket, setWeightBucket] = useState<WeightBucket>("5-15g");
  const [subTypeEn, setSubTypeEn] = useState("Necklace");
  const [subTypeMr, setSubTypeMr] = useState("हार");

  const runAction = async (action: string, payload: unknown, msg: string) => {
    setBusy(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, payload }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        snapshot?: CmsSnapshot;
        error?: string;
      };
      if (res.ok && data.ok && data.snapshot) {
        setSnapshot(data.snapshot);
        setStatusMsg(msg);
      } else {
        setStatusMsg(data.error ?? "Action failed");
      }
    } catch {
      setStatusMsg("Network error saving change");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-8">
      {statusMsg ? (
        <div
          role="status"
          className="rounded-[8px] border border-[#F4CC6C] bg-[#2D1545] px-4 py-3 text-sm font-medium text-[#FCE4B4]"
        >
          {statusMsg}
        </div>
      ) : null}

      {/* Daily Gold & Silver Rate Editor */}
      <section className="rounded-[16px] border border-[#B48CCC] bg-[#2D1545] p-6">
        <h2 className="text-xl font-semibold text-[#FCE4B4]">
          1. Daily Gold & Silver Rates (F8)
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-xs text-[#F4CC6C]">
            24K Gold (per 10g ₹)
            <input
              type="number"
              value={rate24k}
              onChange={(e) => setRate24k(Number(e.target.value))}
              className="focus-gold mt-1 w-full rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
            />
          </label>
          <label className="block text-xs text-[#F4CC6C]">
            22K 916 Gold (per 10g ₹)
            <input
              type="number"
              value={rate22k}
              onChange={(e) => setRate22k(Number(e.target.value))}
              className="focus-gold mt-1 w-full rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
            />
          </label>
          <label className="block text-xs text-[#F4CC6C]">
            18K Gold (per 10g ₹)
            <input
              type="number"
              value={rate18k}
              onChange={(e) => setRate18k(Number(e.target.value))}
              className="focus-gold mt-1 w-full rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
            />
          </label>
          <label className="block text-xs text-[#F4CC6C]">
            Silver (per 1kg ₹)
            <input
              type="number"
              value={silver1kg}
              onChange={(e) => setSilver1kg(Number(e.target.value))}
              className="focus-gold mt-1 w-full rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
            />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2 text-sm text-[#F4E4FC]">
            <input
              type="checkbox"
              checked={rateVisible}
              onChange={(e) => setRateVisible(e.target.checked)}
              className="h-4 w-4 accent-[#F4CC6C]"
            />
            Show rate ticker on website
          </label>
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              runAction(
                "updateRate",
                {
                  isVisible: rateVisible,
                  rate24kPer10g: rate24k,
                  rate22kPer10g: rate22k,
                  rate18kPer10g: rate18k || undefined,
                  silverRatePerKg: silver1kg || undefined,
                },
                "Daily rates updated and live pages revalidated."
              )
            }
            className="focus-gold min-h-[44px] rounded-[8px] bg-[#F4CC6C] px-5 py-2 font-label text-sm font-bold text-[#441B5D] hover:bg-[#CC9C44]"
          >
            Publish Today&apos;s Rates
          </button>
        </div>
      </section>

      {/* Quick Add Product */}
      <section className="rounded-[16px] border border-[#B48CCC] bg-[#2D1545] p-6">
        <h2 className="text-xl font-semibold text-[#FCE4B4]">
          2. Add Catalogue Design (F10)
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="text"
            placeholder="SKU (e.g. NGD-GL-015)"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="focus-gold rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
          />
          <input
            type="text"
            placeholder="Design Name (English)"
            value={nameEn}
            onChange={(e) => setNameEn(e.target.value)}
            className="focus-gold rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
          />
          <input
            type="text"
            placeholder="डिझाइन नाव (मराठी)"
            value={nameMr}
            onChange={(e) => setNameMr(e.target.value)}
            className="focus-gold rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
          />
          <select
            value={collectionSlug}
            onChange={(e) =>
              setCollectionSlug(e.target.value as CollectionSlug)
            }
            className="focus-gold rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
          >
            <option value="gold">Gold</option>
            <option value="diamond">Diamond</option>
            <option value="bridal">Bridal</option>
            <option value="coins">Coins & Bars</option>
            <option value="silver">Silver</option>
          </select>
          <input
            type="text"
            placeholder="Purity (e.g. 22K (916) Hallmarked)"
            value={purity}
            onChange={(e) => setPurity(e.target.value)}
            className="focus-gold rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
          />
          <input
            type="text"
            placeholder="Weight Range (e.g. 10g – 14g)"
            value={weightRange}
            onChange={(e) => setWeightRange(e.target.value)}
            className="focus-gold rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
          />
          <select
            value={weightBucket}
            onChange={(e) => setWeightBucket(e.target.value as WeightBucket)}
            className="focus-gold rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
          >
            <option value="under-5g">Under 5g</option>
            <option value="5-15g">5g – 15g</option>
            <option value="15-30g">15g – 30g</option>
            <option value="30g-plus">30g+ Bridal</option>
          </select>
          <input
            type="text"
            placeholder="Sub-type (English)"
            value={subTypeEn}
            onChange={(e) => setSubTypeEn(e.target.value)}
            className="focus-gold rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
          />
          <input
            type="text"
            placeholder="प्रकार (मराठी)"
            value={subTypeMr}
            onChange={(e) => setSubTypeMr(e.target.value)}
            className="focus-gold rounded-[8px] border border-[#B48CCC] bg-[#441B5D] px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            runAction(
              "addProduct",
              {
                sku,
                nameEn,
                nameMr,
                collectionSlug,
                purity,
                weightRange,
                weightBucket,
                subTypeEn,
                subTypeMr,
              },
              "New product added to catalogue."
            )
          }
          className="focus-gold mt-4 min-h-[44px] rounded-[8px] bg-[#F4CC6C] px-5 py-2 font-label text-sm font-bold text-[#441B5D] hover:bg-[#CC9C44]"
        >
          Add Product
        </button>
      </section>

      {/* Product Visibility List */}
      <section className="rounded-[16px] border border-[#B48CCC] bg-[#2D1545] p-6">
        <h2 className="text-xl font-semibold text-[#FCE4B4]">
          3. Show / Hide Existing Products
        </h2>
        <div className="mt-4 divide-y divide-[#B48CCC]/30">
          {snapshot.products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-medium text-[#FCE4B4]">
                  {product.name.en} / {product.name.mr}
                </p>
                <p className="text-xs text-[#B48CCC]">
                  {product.sku} • {product.collectionSlug.toUpperCase()} •{" "}
                  {product.purity} • {product.weightRange}
                </p>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  runAction(
                    "toggleProduct",
                    {
                      productId: product.id,
                      isPublished: !product.isPublished,
                    },
                    `Updated visibility for ${product.sku}.`
                  )
                }
                className={`focus-gold min-h-[38px] rounded-[8px] px-4 py-1.5 font-label text-xs font-bold ${
                  product.isPublished
                    ? "bg-[#F4CC6C] text-[#441B5D]"
                    : "border border-[#B48CCC] text-[#F4E4FC]"
                }`}
              >
                {product.isPublished ? "Published (Click to Hide)" : "Hidden (Click to Show)"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
