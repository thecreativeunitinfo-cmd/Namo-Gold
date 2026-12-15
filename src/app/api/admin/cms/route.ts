import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getCmsSnapshot, saveCmsOverrides } from "@/lib/cms/repository";
import {
  adminNewProductSchema,
  adminProductToggleSchema,
  adminRateUpdateSchema,
} from "@/lib/validation";

const CATEGORY_DEFAULT_IMAGE: Record<string, string> = {
  gold: "/images/catalogue/gold-necklace.jpg",
  diamond: "/images/catalogue/diamond-ring.jpg",
  bridal: "/images/catalogue/bridal-haar.jpg",
  coins: "/images/catalogue/gold-coin.jpg",
  silver: "/images/catalogue/silver-kalash.jpg",
};

export async function GET() {
  const snapshot = await getCmsSnapshot();
  return NextResponse.json({ ok: true, snapshot });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { action?: string; payload?: unknown };

    if (body.action === "updateRate") {
      const parsed = adminRateUpdateSchema.safeParse(body.payload);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid rate" },
          { status: 400 }
        );
      }

      const updated = await saveCmsOverrides((current) => ({
        ...current,
        goldRate: {
          ...current.goldRate,
          ...parsed.data,
          updatedAt: new Date().toISOString(),
        },
      }));

      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, snapshot: updated });
    }

    if (body.action === "toggleProduct") {
      const parsed = adminProductToggleSchema.safeParse(body.payload);
      if (!parsed.success) {
        return NextResponse.json(
          { ok: false, error: "Invalid product toggle request" },
          { status: 400 }
        );
      }

      const updated = await saveCmsOverrides((current) => ({
        ...current,
        products: current.products.map((p) =>
          p.id === parsed.data.productId
            ? { ...p, isPublished: parsed.data.isPublished }
            : p
        ),
      }));

      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, snapshot: updated });
    }

    if (body.action === "addProduct") {
      const parsed = adminNewProductSchema.safeParse(body.payload);
      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            error: parsed.error.issues[0]?.message ?? "Invalid product fields",
          },
          { status: 400 }
        );
      }

      const d = parsed.data;
      const slugBase = d.nameEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      const newProduct = {
        id: `prod-${crypto.randomUUID().slice(0, 8)}`,
        sku: d.sku.toUpperCase(),
        slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
        name: { en: d.nameEn, mr: d.nameMr },
        collectionSlug: d.collectionSlug,
        subType: { en: d.subTypeEn, mr: d.subTypeMr },
        image:
          CATEGORY_DEFAULT_IMAGE[d.collectionSlug] ??
          "/images/catalogue/gold-necklace.jpg",
        purity: d.purity,
        weightRange: d.weightRange,
        weightBucket: d.weightBucket,
        isFeatured: false,
        isPublished: true,
      };

      const updated = await saveCmsOverrides((current) => ({
        ...current,
        products: [newProduct, ...current.products],
      }));

      revalidatePath("/", "layout");
      return NextResponse.json({ ok: true, snapshot: updated });
    }

    return NextResponse.json(
      { ok: false, error: "Unknown action" },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to save CMS change" },
      { status: 500 }
    );
  }
}
