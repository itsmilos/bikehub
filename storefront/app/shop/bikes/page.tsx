import { medusa } from "@/lib/medusa";
import ProductGrid from "@/components/ProductGrid";

const REGION_ID = "reg_01KZE926Z11DCHDXSYRT98W46K";

const BIKE_COLLECTIONS = [
  "pcol_01KZGEDGRRTGHTE0Q63DBQ41TW",
  "pcol_01KZGFCME2BYV96KHR8H7CK208",
  "pcol_01KZGG0A093293N6SHT3VW4TF5",
  "pcol_01KZGGECWVRAB6M57CTEJ27BW6",
];

export default async function BikesPage() {
  const responses = await Promise.all(
    BIKE_COLLECTIONS.map((collectionId) =>
      medusa.store.product.list({
        collection_id: [collectionId],
        fields: "*variants.calculated_price",
        region_id: REGION_ID,
      }),
    ),
  );

  const products = responses.flatMap((response: any) => response.products);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/40">
          BikeHub
        </p>

        <h1 className="mt-2 text-4xl font-black">Bikes</h1>

        <p className="mt-3 text-black/60">
          Explore our collection of mountain, road, gravel and electric bikes.
        </p>
      </div>

      <ProductGrid products={products} />
    </main>
  );
}
