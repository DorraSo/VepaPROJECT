import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// Returns ALL categories (parents + children) flat for select dropdowns
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      include: { parent: true },
      orderBy: [{ parentId: "asc" }, { sortOrder: "asc" }],
    });
    return NextResponse.json(categories);
  } catch (error) {
    console.error("Failed to fetch all categories:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}
