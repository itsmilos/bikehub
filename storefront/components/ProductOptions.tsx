"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

interface ProductOptionsProps {
  product: {
    options: any[];
    variants: any[];
  };
}

export default function ProductOptions({ product }: ProductOptionsProps) {
  const { addToCart } = useCart();

  const [selectedValues, setSelectedValues] = useState<{
    [key: string]: string;
  }>({});

  const [added, setAdded] = useState(false);

  const handleOptionChange = (optionId: string, valueId: string) => {
    setSelectedValues((prev) => ({
      ...prev,
      [optionId]: valueId,
    }));

    setAdded(false);
  };

  const selectedVariant = product.variants.find((variant) =>
    variant.options.every(
      (option: any) => selectedValues[option.option_id] === option.id,
    ),
  );

  const handleAddToCart = async () => {
    if (!selectedVariant) return;

    await addToCart(selectedVariant.id);

    setAdded(true);
  };

  return (
    <div className="space-y-8">
      {product.options.map((option: any) => (
        <div key={option.id}>
          <p className="mb-3 text-sm font-bold">{option.title}</p>

          <div className="flex flex-wrap gap-2">
            {option.values.map((value: any) => {
              const selected = selectedValues[option.id] === value.id;

              return (
                <button
                  type="button"
                  key={value.id}
                  onClick={() => handleOptionChange(option.id, value.id)}
                  className={`min-w-14 rounded-lg border px-4 py-3 text-sm font-medium transition ${
                    selected
                      ? "border-black bg-black text-white"
                      : "border-black/10 bg-white hover:border-black"
                  }`}
                >
                  {value.value}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <button
        type="button"
        disabled={!selectedVariant}
        onClick={handleAddToCart}
        className="w-full rounded-xl bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:bg-black/20"
      >
        {added ? "Added to Cart ✓" : "Add to Cart"}
      </button>
    </div>
  );
}
