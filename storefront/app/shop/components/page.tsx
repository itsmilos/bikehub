import { medusa } from "@/lib/medusa";
import ProductGrid from "@/components/ProductGrid";

const REGION_ID = "reg_01KZE926Z11DCHDXSYRT98W46K";

const COMPONENTS_COLLECTION_ID = "pcol_01KZGGTC7Z3GV0C17PSXVRNZJA";

export default async function ComponentsPage() {
  const { products } = await medusa.store.product.list({
    collection_id: [COMPONENTS_COLLECTION_ID],
    fields: "*variants.calculated_price",
    region_id: REGION_ID,
  });

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
          BikeHub
        </p>

        <h1 className="mt-2 text-4xl font-black">Components</h1>

        <p className="mt-3 text-black/60">
          Explore our collection of components for mountain, road, gravel and
          electric bikes.
        </p>
      </div>

      <ProductGrid products={products} />
    </main>
  );
}
