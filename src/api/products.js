import baseUrl from "../utils/axios";

//All products
export const fetchProducts = async ({ queryKey }) => {
    const response = await baseUrl.get(`/${queryKey[0]}`);
    return response.data;
}

//Single product
export const fetchProduct = async ({ queryKey }) => {
    const response = await baseUrl.get(`/${queryKey[0]}/${queryKey[1]}`);
    return response.data;
}


