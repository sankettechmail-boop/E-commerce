import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",

    initialState: {
        cartItems: []
    },

    reducers: {

        addToCart: (state, action) => {

            const item = action.payload

            const exist = state.cartItems.find(
                i => i.id === item.id
            )

            if (exist) {

                if (exist.quantity < item.stock) {
                    exist.quantity += 1
                }

            } else {

                state.cartItems.push({
                    ...item,
                    quantity: 1
                })

            }

        },

        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter(
                item => item.id !== action.payload
            )
        },

        increaseQty: (state, action) => {

            const item = state.cartItems.find(
                i => i.id === action.payload
            )

            if (item.quantity < item.stock) {
                item.quantity += 1
            }

        },

        decreaseQty: (state, action) => {

            const item = state.cartItems.find(
                i => i.id === action.payload
            )

            if (item.quantity > 1) {
                item.quantity -= 1
            }

        }

    }

})

export const {
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty
} = cartSlice.actions

export default cartSlice.reducer