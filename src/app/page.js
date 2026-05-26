import backgroundImage from "../../public/home/bg-image.png";
import Image from "next/image";
import Link from "next/link";
import CpuChipIcon from "@heroicons/react/24/outline/CpuChipIcon";
import { getAllProducts } from "@/db/queries";

export default async function Home() {
  const products = await getAllProducts();
  const featured = products.slice(0, 3); // Get the first 3 products as featured

  return (
    <div className="flex flex-col relative justify-center items-center h-screen">
      <Image
        className="blur-sm"
        src={backgroundImage}
        alt="Background Image"
        fill
        sizes="100vw"
        quality={75}
        style={{ objectFit: "cover" }}
      />

      <div className="flex flex-col justify-center items-center bg-purple-100 rounded-md p-2 w-11/12 sm:w-3/4 lg:w-2/5 z-10">
        <div className="flex pb-5 mb-5 text-5xl text-purple-800">
          <CpuChipIcon className="w-12 h-12" />
          <p>Teknocart</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mb-5">
          {featured.map((product) => (
            <div
              key={product.id}
              className="flex flex-col items-center bg-white rounded-md p-2 w-32"
            >
              <div className="relative w-20 h-20">
                <Image
                  src={product.cover}
                  alt={product.name}
                  fill
                  className="object-cover rounded-md"
                  sizes="80px"
                />
              </div>
              <p className="text-xs text-center mt-1 font-semibold">
                {product.name}
              </p>
              <p className="text-xs text-purple-700">${product.price}</p>
            </div>
          ))}
        </div>
        <div>
          <Link
            href="/store"
            className="bg-purple-700 text-white rounded-sm p-2"
          >
            Take me to the store
          </Link>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-5 text-xs text-gray-600">
          <span>✓ 10,000+ Happy Customers</span>
          <span>✓ Free Shipping</span>
          <span>✓ Trusted Quality</span>
        </div>
        <div className="mt-5 text-center border-t border-purple-200 pt-4 px-4">
          <p className="text-sm font-semibold text-purple-800">
            Teknocart is an e-commerce platform built for tech enthusiasts.
          </p>
          <p className="mt-1 text-xs text-gray-500">
            We offer the best products at the best prices with a safe shopping
            experience.
          </p>
        </div>
      </div>
    </div>
  );
}
