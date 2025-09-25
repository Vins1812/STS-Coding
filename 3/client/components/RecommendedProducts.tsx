import { ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";

const products = [
  {
    image: "https://api.builder.io/api/v1/image/assets/TEMP/e89ece0f58595d8b3096ed322ee96ddf11390fbd?width=354",
    title: "Core 19-14900K",
    price: "Rp 8.150.000"
  },
  {
    image: "https://api.builder.io/api/v1/image/assets/TEMP/2346c532250ef269fc9cabbe23bffb5a75416ac2?width=354",
    title: "RTX 5090",
    price: "Rp 60.150.000"
  },
  {
    image: "https://api.builder.io/api/v1/image/assets/TEMP/16d766bb49ad8a925c9a7b78430ad238374a5a1a?width=354",
    title: "RAM 128GB DDR5",
    price: "Rp 8.864.000"
  },
  {
    image: "https://api.builder.io/api/v1/image/assets/TEMP/2d70e9813916c4b3b6c05bbbee23fcbfa439a851?width=354",
    title: "ROG PSU 1200W+ Platinum",
    price: "Rp5.770.000"
  },
  {
    image: "https://api.builder.io/api/v1/image/assets/TEMP/09246c921e2baea8b87792f49dfe63d51eccc0f1?width=354",
    title: "Casing Hyte Y70 Touch Infinite",
    price: "Rp 6.950.000"
  },
  {
    image: "https://api.builder.io/api/v1/image/assets/TEMP/25fb0734f92c3f6c1572ee8183a27ae6a4172a27?width=354",
    title: "ROG RYUJIN III 360 ARGB AIO Liquid",
    price: "Rp 5.652.500"
  },
  {
    image: "https://api.builder.io/api/v1/image/assets/TEMP/60c935d2c1bcd4f864df1d32861ffc7d79cb2a2c?width=354",
    title: "ROG MAXIMUS Z690 EXTREME",
    price: "Rp 35.950.000"
  },
  {
    image: "https://api.builder.io/api/v1/image/assets/TEMP/d375a6d9826bd5c25182551320c15b5f48207e24?width=354",
    title: "Samsung 55\" Odyssey Ark",
    price: "Rp 37.490.000"
  }
];

export default function RecommendedProducts() {
  return (
    <section className="w-full bg-vsk-lightgray py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1510px] mx-auto relative">
        {/* Section Title */}
        <h2 className="text-[36px] font-semibold text-black mb-12 pl-12">
          Recommended For You
        </h2>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-[120px] gap-y-16 pl-12">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              image={product.image}
              title={product.title}
              price={product.price}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="absolute right-0 top-[180px] flex flex-col gap-6">
          <button className="w-[90px] h-[165px] bg-vsk-searchgray opacity-25 rounded flex items-center justify-center hover:opacity-40 transition-opacity">
            <ChevronRight className="w-[62px] h-[62px] text-gray-600" />
          </button>
        </div>
        
        <div className="absolute right-0 top-[420px] flex flex-col gap-6">
          <button className="w-[90px] h-[165px] bg-vsk-searchgray opacity-25 rounded flex items-center justify-center hover:opacity-40 transition-opacity">
            <ChevronRight className="w-[62px] h-[62px] text-gray-600" />
          </button>
        </div>
      </div>
    </section>
  );
}
