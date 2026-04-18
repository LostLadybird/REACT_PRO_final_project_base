import { Api, API_CONFIG } from '../../../shared/api';

export type UserUpdateDto = Partial<
	Omit<User, 'favoritesPost' | 'id'> & { password: string }
>;

class UserApi extends Api {
	async getMe() {
		return this.request<User>('/users/me');
	}

	async update(data: UserUpdateDto) {
		return this.request<User>('/users/me', {
			method: 'PATCH',
			body: JSON.stringify(data),
		});
	}
}

export const userApi = new UserApi({
	baseUrl: API_CONFIG.baseUrl,
	headers: {
		'content-type': 'application/json',
		Authorization: `Bearer ${API_CONFIG.token}`,
	},
});
