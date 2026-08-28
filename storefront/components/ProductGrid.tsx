import ProductCard from "@/components/ProductCard";

interface ProductGridProps {
  products: any[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (!products.length) {
    return <p>No products found.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
      {products.map((product) => (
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
  );
}
