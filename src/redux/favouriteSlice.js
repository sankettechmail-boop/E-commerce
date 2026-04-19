import { createSlice } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({

    name: "favourite",

    initialState: {
        favourites: [],
        filteredFavourites: []
    },

    reducers: {

        addFavourite: (state, action) => {

            const exist = state.favourites.find(
                item => item.id === action.payload.id
            )

            if (!exist) {
                state.favourites.push(action.payload)
                state.filteredFavourites = state.favourites
            }

        },

        removeFavourite: (state, action) => {

            state.favourites = state.favourites.filter(
                item => item.id !== action.payload
            )

            state.filteredFavourites = state.favourites

        },

        searchFavourite: (state, action) => {

            state.filteredFavourites = state.favourites.filter(
                item =>
                    item.title
                        .toLowerCase()
                        .includes(action.payload.toLowerCase())
            )

        },

        sortFavourite: (state, action) => {

            const sorted = [...state.filteredFavourites].sort(
                (a, b) => {

                    if (action.payload === "low") {
                        return a.price - b.price
                    }

                    return b.price - a.price

                })

            state.filteredFavourites = sorted

        }

    }

})

export const {
    addFavourite,
    removeFavourite,
    searchFavourite,
    sortFavourite
} = favouriteSlice.actions

export default favouriteSlice.reducer