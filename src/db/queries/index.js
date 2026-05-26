import { productModel } from "@/models/product-model";
import { replaceMongoIdInArray, replaceMongoIdInObject } from "@/app/utils/data-util";

async function getAllProducts() {
     const allProducts = await productModel.find().lean();
     return replaceMongoIdInArray(allProducts);
}

async function getProductById(id) {
    const product = await productModel.findOne({ id }).lean();
    return replaceMongoIdInObject(product);
}

export { getAllProducts, getProductById };