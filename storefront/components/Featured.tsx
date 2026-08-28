import { medusa } from "@/lib/medusa";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default async function FeaturedProducts() {
  const { products } = await medusa.store.product.list({
    fields: "+variants.calculated_price",
    region_id: "reg_01KZE926Z11DCHDXSYRT98W46K",
  });
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-black/40">
            Featured
          </p>

          <h2 className="text-4xl font-black tracking-tight">
            Latest Products
          </h2>
        </div>

        <Link
          href="/shop"
          className="text-sm font-bold underline underline-offset-4"
        >
          View all
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 4).map((product: any) => (
          <ProductCard
            key={product.id}
            id={product.handle}
            title={product.title}
            price={
              product.variants?.[0]?.calculated_price?.calculated_amount ?? 0
            }
            image={product.thumbnail}
            category={product.collection?.title ?? null}
          />
        ))}
      </div>
    </div>
  );
}
