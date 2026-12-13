import { createProduct, getAllProducts, getProducts } from "../services/product.api";
import { setProducts, setSellerProducts } from "../state/product.slice";
import { useDispatch } from "react-redux";

export const useProduct = () => {
    const dispatch = useDispatch();
    async function handleCreateProduct(formData) {
        const data = await createProduct(formData);
        return data.product;
    }

    async function handleGetSellerProduct() {
        const data = await getAllProducts();
        dispatch(setSellerProducts(data.products));

        return data.products;
    }


    async function handleGetProducts() {
        const data = await getProducts();
        dispatch(setProducts(data.products));
        return data.products;
    }




    return { handleCreateProduct, handleGetSellerProduct, handleGetProducts };
}