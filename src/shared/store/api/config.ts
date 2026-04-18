import { fetchBaseQuery } from '@reduxjs/toolkit/query';
import { RootState } from '../types';
import { env } from '../../config/env';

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
