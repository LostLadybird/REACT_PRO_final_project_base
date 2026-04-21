export const env = {
	API_URL:
		typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL
			? import.meta.env.VITE_API_URL
			: process.env.API_URL || '',

	NODE_ENV:
		typeof import.meta !== 'undefined' && import.meta.env?.MODE
			? import.meta.env.MODE
			: process.env.NODE_ENV || 'development',
} as const;
