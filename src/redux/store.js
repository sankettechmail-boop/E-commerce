import { configureStore } from "@reduxjs/toolkit";

import {
  persistStore,
  persistReducer
} from "redux-persist";

import AsyncStorage from "@react-native-async-storage/async-storage";

import cartReducer from "./cartSlice";
import productReducer from "./productSlice";
import favouriteReducer from "./favouriteSlice";

import { combineReducers } from "redux";

const rootReducer = combineReducers({

  cart: cartReducer,
  product: productReducer,
  favourite: favouriteReducer

});


const persistConfig = {

  key: "root",
  storage: AsyncStorage,

  whitelist: [
    "cart",
    "favourite"
  ]

};

const persistedReducer =
  persistReducer(persistConfig, rootReducer);


export const store = configureStore({

  reducer: persistedReducer,

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false
    })

});


export const persistor =
  persistStore(store);