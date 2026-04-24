import { configureStore } from "@reduxjs/toolkit";
import FetchComponent from './FetchComponent';
import CartSlicer from './CartSlicer';

export const store = configureStore({
    reducer:{
        products: FetchComponent,
        cart : CartSlicer
    },
})

export default store;