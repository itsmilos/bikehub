"use client";

const brands = [
  "SANTA CRUZ",
  "SCOTT",
  "TREK",
  "SPECIALIZED",
  "GIANT",
  "CANNONDALE",
  "FOX",
  "SHIMANO",
];

export default function BrandSlider() {
  return (
    <section className="overflow-hidden border-y border-black/10 bg-white py-8">
      <div className="relative flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center">
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={`${brand}-${index}`}
              className="mx-10 shrink-0 text-xl font-black tracking-tight text-black/30 transition hover:text-black"
            >
              {brand}
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="flex shrink-0 animate-marquee items-center"
        >
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={`${brand}-duplicate-${index}`}
              className="mx-10 shrink-0 text-xl font-black tracking-tight text-black/30 transition hover:text-black"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
