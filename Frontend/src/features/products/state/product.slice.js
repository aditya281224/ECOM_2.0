import { createSlice } from "@reduxjs/toolkit";


const productSlice = createSlice({
    name: "product",
    initialState: {
        sellerProducts: [],
        products: []
    },
    reducers: {
        setSellerProducts: (State, action) => {
            State.sellerProducts = action.payload;
        },
        setProducts: (state, action) => {
            state.products = action.payload;
        }
    }

})


export const { setSellerProducts, setProducts } = productSlice.actions
export default productSlice.reducer