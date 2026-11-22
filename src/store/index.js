import { configureStore } from "@reduxjs/toolkit";
import favoriteReducer from "./slices/favoriteSlice"
import filterReducer from "./slices/filterSlice"

export const store = configureStore({
    reducer:{
      favorites:  favoriteReducer,
      filters : filterReducer
    },
})