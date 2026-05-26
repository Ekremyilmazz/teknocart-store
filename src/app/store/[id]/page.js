import ProductDetail from "@/components/products/ProductDetail";
import { getProductById } from "@/db/queries";

const ProductDetailPage = async ({params}) => {
    const {id} = await params;
    const product = await getProductById(id);
    return (
        <div className="p-6">
            <ProductDetail product={product} />
        </div>
    )
}

export default ProductDetailPage;