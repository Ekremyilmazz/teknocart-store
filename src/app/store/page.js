import { getAllProducts } from "@/db/queries";
import ProductList from "@/components/products/ProductList";

const StorePage = async () => {
  const products = await getAllProducts();

  return(
    <div className="p-6">
      <h1 className="text-3xl font-bold mt-10">Get products as your needs</h1>
      <ProductList products={products} />
    </div>
  )
};

export default StorePage;
