import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";


const cartSlice = createSlice({
    name:'cart',
    initialState:{
        items:[],
    },
    reducers:{
        addToCart: (state , action) =>{
            const newItem = action.payload;
            const existingItem = state.items.find(item => item.id === newItem.id);

            if(existingItem){
                existingItem.quantity +=1;
            }
            else{
                state.items.push({...newItem , quantity: 1});
            }
        },

        updateQuantity: (state , action) =>{
            const {id , quantity} = action.payload;
            const product = state.items.find(item => item.id === id);

            if(product){
                if(quantity <=0){
                    state.items = state.items.filter(item => item.id !== id);
                }
                else {
                    product.quantity = quantity;
                }
            }
        },

        increaseQuantity : (state , action) =>{
            const itemId = action.payload;
            const product = state.items.find(item => item.id === itemId);

            if(product){
                product.quantity +=1;
            }
        },

        decreaseQuantity : (state , action) =>{
            const itemId = action.payload;
            const product = state.items.find(item => item.id === itemId);

            if(product){
                if(product.quantity === 1){
                    state.items = state.items.filter(item => item.id !== itemId);
                }
                else{
                    product.quantity -=1;
                }
            }
        },

        removeFromCart: (state , action) =>{
            const itemId = action.payload;
            state.items = state.items.filter(item => item.id !== itemId);
        },

        clearCart: (state) =>{
            state.items = [];
        }


    }
})

export const selectCartItem = (state) => state.cart.items;
export const getAllQuantity = (state) => state.cart.items.quantity;
export const {addToCart , removeFromCart , updateQuantity , increaseQuantity , decreaseQuantity , clearCart} = cartSlice.actions;



export default cartSlice.reducer;