import { medusa } from "@/lib/medusa";
import ProductOptions from "@/components/ProductOptions";

interface ProductPageProps {
  params: Promise<{
    handle: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;

  const { products } = await medusa.store.product.list({
    handle,
    fields: "*variants.calculated_price",
    region_id: "reg_01KZE926Z11DCHDXSYRT98W46K",
  });

  const product = products[0];

  if (!product) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-6">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </main>
    );
  }

  const price = product.variants?.[0]?.calculated_price?.calculated_amount ?? 0;

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Product image */}
        <div className="overflow-hidden rounded-3xl bg-white">
          <div className="aspect-square">
            {product.thumbnail && (
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Product information */}
        <div className="flex flex-col justify-center">
          {product.collection?.title && (
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-black/40">
              {product.collection.title}
            </p>
          )}

          <h1 className="text-4xl font-black tracking-tight lg:text-5xl">
            {product.title}
          </h1>

          <p className="mt-5 text-2xl font-black">€{price.toFixed(2)}</p>

          {product.description && (
            <p className="mt-8 max-w-xl leading-7 text-black/60">
              {product.description}
            </p>
          )}

          <div className="my-8 h-px bg-black/10" />

          <ProductOptions product={product} />
        </div>
      </div>
    </main>
  );
}
