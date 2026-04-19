import { createApi } from '@reduxjs/toolkit/query/react';
import { customBaseQuery } from '../../../shared/api';

export const reviewApi = createApi({
	reducerPath: 'reviewApi',
	baseQuery: customBaseQuery,
	tagTypes: ['Review'],
	endpoints: (builder) => ({
		addReview: builder.mutation<
			Review,
			{ productId: string; data: Pick<Review, 'text' | 'rating'> }
		>({
			query: ({ productId, data }) => ({
				url: `/reviews/leave/${productId}`,
				method: 'POST',
				body: data,
			}),
			invalidatesTags: ['Review'],
		}),
	}),
});

export const { useAddReviewMutation } = reviewApi;
