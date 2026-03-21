import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { ProductState } from "../../app/types";
import { fetchCategoriesAPI, fetchProductByIdAPI, fetchProductsAPI } from "./productsAPI";

export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
    const response = await fetchProductsAPI();
    return response.data.products;
})

export const fetchCategories = createAsyncThunk("products/fetchCategories", async () => {
    const response = await fetchCategoriesAPI();
    return response.data;
})

export const fetchProductById = createAsyncThunk("product/fetchProductById", async (id: number) => {
    const response = await fetchProductByIdAPI(id);
    return response.data;
})

const initialProductState: ProductState = {
    items: [],
    categories: [],
    selectedCategory: "all",
    selectedProduct: null,
    itemsStatus: "idle",
    categoryStatus: "idle",
    productStatus: "idle",
    error: null,
    sortOption: "default",
    searchTerm: "",
}

const productsSlice = createSlice({
    name: "products",
    initialState: initialProductState,
    reducers: {
        setCategory: (state, action) => {
            state.selectedCategory = action.payload;

            if (action.payload === "all") {
                // state.filteredItems = state.items;
            } else {
                // state.filteredItems = state.items.filter(
                //   (item) => item.category === action.payload,
                // );
            }
        },
        setSortOption: (state, action) => {
            state.sortOption = action.payload;
        },
        setSearchTerm: (state, action) => {
            // console.log("setSearchTerm fired:", action.payload);
            state.searchTerm = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.itemsStatus = "loading";
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                // console.log("fetchProducts fulfilled");
                state.itemsStatus = "succeeded";
                state.items = action.payload;
                // state.filteredItems = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.itemsStatus = "failed";
                state.error = action.error.message ?? null;
            })
            .addCase(fetchCategories.pending, (state) => {
                state.categoryStatus = "loading";
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categoryStatus = "succeeded";
                state.categories = action.payload;
            })
            .addCase(fetchCategories.rejected, (state, action) => {
                state.categoryStatus = "failed";
                state.error = action.error.message ?? null;
            })
            .addCase(fetchProductById.pending, (state) => {
                state.productStatus = "loading";
            })
            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.productStatus = "succeeded";
                state.selectedProduct = action.payload;
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.productStatus = "failed";
                state.error = action.error.message ?? null;
            });
    },
})

export default productsSlice.reducer;
export const { setCategory, setSortOption, setSearchTerm } =
    productsSlice.actions;