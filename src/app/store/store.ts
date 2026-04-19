import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { authApi, userSlice, userApi } from '../../entities/user';
import { cartSlice } from '../../entities/cart';
import { productsApi, productsSlice } from '../../entities/products';
import { env } from '../../shared/config';
import { Api } from '../../shared/api';
import { currentProductSlice } from '../../entities/product';
import { reviewApi } from '../../entities/review';

export const rootReducer = combineReducers({
	[userSlice.name]: userSlice.reducer,
	[cartSlice.name]: cartSlice.reducer,
	[productsSlice.name]: productsSlice.reducer,
	[currentProductSlice.name]: currentProductSlice.reducer,
	[authApi.reducerPath]: authApi.reducer,
	[productsApi.reducerPath]: productsApi.reducer,
	[userApi.reducerPath]: userApi.reducer,
	[reviewApi.reducerPath]: reviewApi.reducer,
});

export const store = configureStore({
	reducer: rootReducer,
	devTools: env.NODE_ENV !== 'production',
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			thunk: {
				extraArgument: Api,
			},
		}).concat([authApi.middleware, productsApi.middleware, userApi.middleware, reviewApi.middleware]),
});
