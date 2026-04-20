import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("products", async () => {
    const response = await fetch("https://dummyjson.com/products");
    const json = await response.json();
    return json.products;
})

const initialState = {
    items: [],
    status: null,
    error: null
}

const productSlice = createSlice({
    name: "productSlice",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, actions) => {
            state.items = actions.payload,
            state.status = "succeeded"
        })
    }
})

export default productSlice.reducer;