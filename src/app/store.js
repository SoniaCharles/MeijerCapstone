import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsReducer';
import transactionsReducer from './transactionsReducer';
import cartReducer from './cartReducer';

export default configureStore({
    reducer: {
        productsReducer: productsReducer,
        transactionsReducer: transactionsReducer,
        cartReducer: cartReducer,
    },
});