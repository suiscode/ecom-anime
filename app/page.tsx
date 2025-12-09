import { db } from "@/db";
import { products } from "@/db/schema";

export default async function Home() {
  const product = await db.select().from(products);
  console.log(product);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      "Coming soon"
    </div>
  );
}
