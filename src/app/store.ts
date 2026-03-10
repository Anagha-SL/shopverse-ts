import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice"
import productReducer from "../features/product/productSlice"
import { useDispatch, useSelector } from "react-redux";
import type { CartItems } from "./types";

const store = configureStore({
    reducer: {
        cart: cartReducer,
        products: productReducer
    }
})

let currentCart: CartItems[];
store.subscribe(() => {
    const previousCart = currentCart;
    currentCart = store.getState().cart.items;

    if (previousCart !== currentCart) {
        localStorage.setItem("cart", JSON.stringify(currentCart));
    }
});

export default store;

export type AppStore = typeof store
export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()