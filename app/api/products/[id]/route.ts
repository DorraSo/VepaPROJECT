import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!product) return NextResponse.json({ error: "Produit introuvable" }, { status: 404 });
    return NextResponse.json(product);
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updateData: Record<string, unknown> = {};
    const fields = [
      "title", "description", "price", "compareAt", "costPerItem",
      "sku", "barcode", "quantity", "trackQuantity", "continueSellingWhenOutOfStock",
      "categoryId", "images", "status", "tags", "collections",
      "vendor", "productType", "weight", "weightUnit", "physicalProduct",
      "themeTemplate", "seoTitle", "seoDescription", "isActive",
    ];

    for (const field of fields) {
      if (body[field] !== undefined) updateData[field] = body[field];
    }

    if (updateData.categoryId === "") updateData.categoryId = null;

    if (body.title) {
      updateData.slug = slugify(body.title);
      const existing = await prisma.product.findFirst({
        where: { slug: updateData.slug as string, NOT: { id } },
      });
      if (existing) updateData.slug = `${updateData.slug}-${Date.now().toString(36)}`;
    }

    const product = await prisma.product.update({
      where: { id },
      data: updateData,
      include: { category: true },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Failed to update product:", error);
    return NextResponse.json({ error: "Erreur lors de la mise à jour" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete product:", error);
    return NextResponse.json({ error: "Erreur lors de la suppression" }, { status: 500 });
  }
}
