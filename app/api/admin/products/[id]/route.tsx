import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/index";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, Number(id)));

  return NextResponse.json(product);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const { title, sku, published } = body;

  const updated = await db
    .update(products)
    .set({ title, sku, published })
    .where(eq(products.id, Number(id)))
    .returning();

  return NextResponse.json(updated);
}
