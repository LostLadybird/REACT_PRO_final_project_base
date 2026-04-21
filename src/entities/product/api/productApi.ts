import { Api, API_CONFIG } from '../../../shared/api';

export type ProductListResponse = {
	products: Product[];
	length: number;
};

export type ProductLikeResponse = {
	like: Like;
	message: string;
};

class ProductApi extends Api {
	async getAll() {
		return this.request<ProductListResponse>('/products');
	}

	async getById(id: string) {
		return this.request<Product>(`/products/${id}`);
	}

	async toggleLike(id: string, isLiked: boolean) {
		return this.request<ProductLikeResponse>(`/products/${id}/likes`, {
			method: isLiked ? 'DELETE' : 'PUT',
		});
	}
}

export const productApi = new ProductApi({
	baseUrl: API_CONFIG.baseUrl,
	headers: {
		'content-type': 'application/json',
		Authorization: `Bearer ${API_CONFIG.token}`,
	},
});
