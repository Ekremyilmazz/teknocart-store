import Image from "next/image";
import Link from "next/link";
import AddToCart from "./AddToCart";

const ProductCard = ({ product }) => {
  return (
    <div className="group flex flex-col items-center rounded-xl bg-gray-50 p-2 shadow-sm">
      <Link href={`store/${product.id}`}>
        <div className=" overflow-hidden">
          <div className="relative h-24 w-24">
            <Image
              className="mr-2 rounded-md object-cover transition-transform duration-300 group-hover:scale-110"
              src={product.cover}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              alt={product.name}
            />
          </div>
        </div>
      </Link>

      <div className="flex flex-col items-center mt-4">
      <p className="text-sm text-center">{product.name}</p>
      </div>
      <p className="text-lg font-bold text-center">
        ${product.price.toFixed(2)}
      </p>
      <AddToCart product={product} />
    </div>
  );
};

export default ProductCard;
