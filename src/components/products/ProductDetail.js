import Image from "next/image";
import AddToCart from "./AddToCart";

const ProductDetail = ({ product }) => {
  return (
     <div className="flex flex-col md:flex-row gap-10 max-w-4xl mx-auto mt-10">
      {/* Resim - Sol */}
      <div className="relative w-full md:w-1/2 h-80 md:h-96 border-2 border-gray-200 rounded-xl overflow-hidden">
        <Image
          className="object-cover"
          src={product.cover}
          fill
          alt={product.name}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Bilgiler - Sağ */}
      <div className="flex flex-col justify-center gap-4 md:w-1/2">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-gray-600">{product.description}</p>
        <p className="text-2xl font-bold text-green-900">${product.price.toFixed(2)}</p>
        <AddToCart product={product} />
      </div>
    </div>
  );
};

export default ProductDetail;
