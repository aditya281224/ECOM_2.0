import axios from "axios";

const productApiInstance = axios.create({
    baseURL: "/api/products",
    withCredentials: true,
})


export async function createProduct(formData) {
    const response = await productApiInstance.post("/", formData);
    return response.data;
}

export async function getAllProducts() {
    const products = await productApiInstance.get("/seller");
    return products.data;
}


export async function getProducts() {
    const products = await productApiInstance.get("/");
    return products.data;
} 