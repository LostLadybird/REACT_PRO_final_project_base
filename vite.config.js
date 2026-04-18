import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
	plugins: [
		react(),
		svgr({
			svgrOptions: {
				exportType: 'named',
				ref: true,
				svgo: false,
				titleProp: true,
			},
			include: '**/*.svg',
		}),
	],
	server: {
		port: 3000,
		open: true,
	},
	build: {
		outDir: 'dist-vite',
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.includes('node_modules')) {
						if (
							id.includes('react') ||
							id.includes('react-dom') ||
							id.includes('react-router')
						) {
							return 'react';
						}
						if (id.includes('@mui') || id.includes('@emotion')) {
							return 'mui';
						}
						return 'vendor';
					}
				},
			},
		},
	},
	css: {
		modules: {
			localsConvention: 'camelCase',
		},
	},
	esbuild: false,
});
