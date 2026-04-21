import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CurrentProductState {
	product: Product | null;
	isLoading: boolean;
	error: string | null;
}

const initialState: CurrentProductState = {
	product: null,
	isLoading: false,
	error: null,
};

export const currentProductSlice = createSlice({
	name: 'currentProduct',
	initialState,
	reducers: {
		setProduct(state, action: PayloadAction<Product>) {
			state.product = action.payload;
			state.isLoading = false;
			state.error = null;
		},
		setLoading(state, action: PayloadAction<boolean>) {
			state.isLoading = action.payload;
		},
		setError(state, action: PayloadAction<string | null>) {
			state.error = action.payload;
			state.isLoading = false;
		},
		addOptimisticReview: (state, action: PayloadAction<Review>) => {
			if (state.product) {
				state.product.reviews.unshift(action.payload);
			}
		},
		removeOptimisticReview: (state, action: PayloadAction<string>) => {
			if (state.product) {
				state.product.reviews = state.product.reviews.filter(
					(review) => review.id !== action.payload
				);
			}
		},
		addRealReview: (state, action: PayloadAction<Review>) => {
			if (state.product) {
				state.product.reviews = state.product.reviews.filter(
					(r) => !r.id.startsWith('temp-')
				);
				state.product.reviews.unshift(action.payload);
			}
		},
		clearProduct(state) {
			state.product = null;
			state.isLoading = false;
			state.error = null;
		},
		addReview: (state, action: PayloadAction<Review>) => {
			if (state.product) {
				state.product.reviews = [action.payload, ...state.product.reviews];
			}
		},
		replaceReview: (
			state,
			action: PayloadAction<{ tempId: string; review: Review }>
		) => {
			if (state.product) {
				const index = state.product.reviews.findIndex(
					(r) => r.id === action.payload.tempId
				);
				if (index !== -1) {
					state.product.reviews[index] = action.payload.review;
				}
			}
		},
		removeReview: (state, action: PayloadAction<string>) => {
			if (state.product) {
				state.product.reviews = state.product.reviews.filter(
					(r) => r.id !== action.payload
				);
			}
		},
	},
	selectors: {
		getCurrentProduct: (state) => state.product,
		getCurrentProductLoading: (state) => state.isLoading,
		getCurrentProductError: (state) => state.error,
		isProductLiked: (state, userId?: string) => {
			if (!state.product || !userId) return false;
			return state.product.likes.some((l) => l.userId === userId);
		},
	},
});

export const currentProductActions = currentProductSlice.actions;
export const currentProductSelectors = currentProductSlice.selectors;
