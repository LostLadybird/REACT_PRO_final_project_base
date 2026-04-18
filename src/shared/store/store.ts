import { configureStore } from '@reduxjs/toolkit';
import AppApi from '../api/ApiServise';
import { authApi } from './api/authApi';
import { productsApi } from './api/productsApi';
import { combineReducers } from 'redux';
import { cartSlice } from './slices/cart';
import { productsSlice } from './slices/products';
import { userSlice } from './slices/user';
import { env } from '../config/env';

export const rootReducer = combineReducers({
	[userSlice.name]: userSlice.reducer,
	[cartSlice.name]: cartSlice.reducer,
	[productsSlice.name]: productsSlice.reducer,
	[authApi.reducerPath]: authApi.reducer,
	[productsApi.reducerPath]: productsApi.reducer,
});

export const store = configureStore({
	reducer: rootReducer,
	devTools: env.NODE_ENV !== 'production',
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			thunk: {
				extraArgument: AppApi,
			},
		}).concat([authApi.middleware, productsApi.middleware]),
});
