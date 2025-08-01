import { configureStore } from "@reduxjs/toolkit";
import TodoSlice from './todoSlice';
import CategorieSlice from './categorieSlice';

const store = configureStore({
  reducer: {
    todo: TodoSlice,
    categorie: CategorieSlice
  }
})

export default store;