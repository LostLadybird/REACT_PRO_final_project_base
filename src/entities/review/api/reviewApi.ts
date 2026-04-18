import { Api, API_CONFIG } from '../../../shared/api';

class ReviewApi extends Api {
	async add(productId: string, data: Pick<Review, 'text' | 'rating'>) {
		return this.request<Review>(`/reviews/leave/${productId}`, {
			method: 'POST',
			body: JSON.stringify(data),
		});
	}
}

export const reviewApi = new ReviewApi({
	baseUrl: API_CONFIG.baseUrl,
	headers: {
		'content-type': 'application/json',
		Authorization: `Bearer ${API_CONFIG.token}`,
	},
});
