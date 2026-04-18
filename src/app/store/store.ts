import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { authApi, userSlice } from '../../entities/user';
import { cartSlice } from '../../entities/cart';
import { productsSlice } from '../../entities/product';
import { productsApi } from '../../entities/products';
import { env } from '../../shared/config';
import { Api } from '../../shared/api';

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
				extraArgument: Api,
			},
		}).concat([authApi.middleware, productsApi.middleware]),
});
