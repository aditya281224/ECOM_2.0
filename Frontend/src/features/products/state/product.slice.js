import { createSlice } from "@reduxjs/toolkit";


const productSlice = createSlice({
    name: "product",
    initialState: {
        sellerProducts: []
    },
    reducers: {
        setSellerProducts: (State, action) => {
            State.sellerProducts = action.payload;
        }
    }

})


export const { setSellerProducts } = productSlice.actions
export default productSlice.reducer