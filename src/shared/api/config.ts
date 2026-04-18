import { fetchBaseQuery } from '@reduxjs/toolkit/query';
import { env } from '../config';
import { RootState } from '../store/types';

export const customBaseQuery = fetchBaseQuery({
	baseUrl: env.API_URL,
	prepareHeaders: (headers, { getState }) => {
		const accessToken = (getState() as RootState).user.accessToken;

		if (accessToken) {
			headers.set('authorization', accessToken);
		}
		return headers;
	},
});
