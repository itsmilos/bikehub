import BrandSlider from "@/components/BrandSlider";
import FeaturedProducts from "@/components/Featured";
import Hero from "@/components/Hero";

export default async function Home() {
  return (
    <>
      <Hero />
      <BrandSlider />
      <FeaturedProducts />
    </>
  );
}
