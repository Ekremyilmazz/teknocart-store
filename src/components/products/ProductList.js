import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  return(
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-4">
    {products.map((product) => {
      return <ProductCard key={product.id} product={product} />;
    })}
  </div>
  );
};

export default ProductList;
