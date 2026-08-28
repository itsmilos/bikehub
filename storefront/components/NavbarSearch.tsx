import { useState, useEffect } from "react";
import { medusa } from "@/lib/medusa";
import Image from "next/image";

interface SearchModalProps {
  isOpen: boolean;
}

const REGION_ID = "reg_01KZE926Z11DCHDXSYRT98W46K";

export default function NavbarSearch({ isOpen }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      if (query.length < 2) {
        setResults([]);
        return;
      }
      const response = await medusa.store.product.list({
        q: query,
        fields: "*variants.calculated_price",
        region_id: REGION_ID,
      });

      setResults(response.products);
    };
    fetchProducts();
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="relative">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        placeholder="Search"
      />

      {isFocused && query.length > 0 && (
        <div className="absolute top-full right-0">
          {results.map((result) => (
            <div key={result.id}>
              <img
                src={result.thumbnail}
                alt={result.title}
                width={50}
                height={50}
              />
              <p>{result.title}</p>
              <h2>
                €{result.variants[0]?.calculated_price?.calculated_amount}
              </h2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
