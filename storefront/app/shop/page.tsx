import { medusa } from "@/lib/medusa";
import ProductCard from "@/components/ProductCard";

export default async function ShopPage() {
  const { products } = await medusa.store.product.list({
    fields: "*variants.calculated_price",
    region_id: "reg_01KZE926Z11DCHDXSYRT98W46K",
  });

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
          BikeHub
        </p>

        <h1 className="mt-2 text-4xl font-black">Shop</h1>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product: any) => (
          <ProductCard
            key={product.id}
            id={product.handle}
            title={product.title}
            image={product.thumbnail}
            category={product.collection?.title ?? null}
            price={
              product.variants?.[0]?.calculated_price?.calculated_amount ?? 0
            }
          />
        ))}
      </div>
    </main>
  );
}
