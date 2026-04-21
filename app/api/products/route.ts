import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const categoryId = searchParams.get("categoryId");
    const search = searchParams.get("search");

    const where: Record<string, unknown> = {};
    if (status && status !== "ALL") where.status = status;
    if (categoryId) where.categoryId = categoryId;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { sku: { contains: search, mode: "insensitive" } },
        { vendor: { contains: search, mode: "insensitive" } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title, description, price, compareAt, costPerItem,
      sku, barcode, quantity, trackQuantity, continueSellingWhenOutOfStock,
      categoryId, images, status, tags, collections,
      vendor, productType, weight, weightUnit, physicalProduct,
      themeTemplate, seoTitle, seoDescription,
    } = body;

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      return NextResponse.json({ error: "Le titre du produit est requis" }, { status: 400 });
    }

    let slug = slugify(title);
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now().toString(36)}`;

    const product = await prisma.product.create({
      data: {
        title: title.trim(),
        slug,
        description: description || null,
        price: price ?? 0,
        compareAt: compareAt || null,
        costPerItem: costPerItem || null,
        sku: sku || null,
        barcode: barcode || null,
        quantity: quantity ?? 0,
        trackQuantity: trackQuantity ?? true,
        continueSellingWhenOutOfStock: continueSellingWhenOutOfStock ?? false,
        categoryId: categoryId || null,
        images: images || [],
        status: status || "DRAFT",
        tags: tags || [],
        collections: collections || [],
        vendor: vendor || null,
        productType: productType || null,
        weight: weight || null,
        weightUnit: weightUnit || "kg",
        physicalProduct: physicalProduct ?? true,
        themeTemplate: themeTemplate || "product",
        seoTitle: seoTitle || null,
        seoDescription: seoDescription || null,
      },
      include: { category: true },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Failed to create product:", error);
    return NextResponse.json({ error: "Erreur lors de la création" }, { status: 500 });
  }
}
