// app/admin/products/page.tsx
import { db } from "@/db/index";
import { products } from "@/db/schema";
import Link from "next/link";

export default async function AdminProductsPage() {
  // Fetch products from Supabase via Drizzle
  const productList = await db.select().from(products);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Admin — Products</h1>
      <Link
        href="/admin/products/new"
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block"
      >
        + New Product
      </Link>

      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead>
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">SKU</th>
            <th className="border px-4 py-2">Title</th>
            <th className="border px-4 py-2">Published</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {productList.map((p) => (
            <tr key={p.id}>
              <td className="border px-4 py-2">{p.id}</td>
              <td className="border px-4 py-2">{p.sku}</td>
              <td className="border px-4 py-2">{p.title}</td>
              <td className="border px-4 py-2">{p.published ? "Yes" : "No"}</td>
              <td className="border px-4 py-2">
                <Link
                  href={`/admin/products/${p.id}/edit`}
                  className="text-blue-500 hover:underline"
                >
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
