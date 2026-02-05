import { configureStore } from "@reduxjs/toolkit";
import reducer from "../fetures/todoSlice";

export const store = configureStore({
    reducer:reducer,
})