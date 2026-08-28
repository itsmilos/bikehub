import Link from "next/link";

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image: string | null;
  category: string | null;
}

export default function ProductCard({
  title,
  image,
  id,
  price,
  category,
}: ProductCardProps) {
  return (
    <Link href={`/products/${id}`} className="group block">
      <div className="overflow-hidden rounded-2xl bg-white">
        <div className="aspect-square overflow-hidden">
          {image && (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </div>

        <div className="p-5">
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-black/50">
            {category}
          </p>

          <h2 className="text-lg font-bold tracking-tight">{title}</h2>

          <p className="mt-2 text-lg font-black">€{price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
}
