interface ProductCardProps {
  image: string;
  title: string;
  price: string;
  className?: string;
}

export default function ProductCard({ image, title, price, className = "" }: ProductCardProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <div className="w-[177px] h-[181px] flex-shrink-0 mb-4">
        <img 
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-[5px]"
        />
      </div>
      <h3 className="text-[20px] font-semibold text-black mb-2 leading-[25px]">
        {title}
      </h3>
      <p className="text-[23px] font-semibold text-black leading-[21px]">
        {price}
      </p>
    </div>
  );
}
