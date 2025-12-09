// app/api/admin/products/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db/index'
import { products } from '@/db/schema'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { title, sku } = body

  const result = await db.insert(products).values({ title, sku }).returning()
  return NextResponse.json(result)
}
