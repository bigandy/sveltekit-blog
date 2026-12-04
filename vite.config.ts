import path from "node:path";

import contentCollections from "@content-collections/vite";
import adapter from "@sveltejs/adapter-auto";
import { sveltekit } from "@sveltejs/kit/vite";
import { svelteDevtools } from "@sveltejs/vite-devtools-svelte";
import { mdsvex } from "mdsvex";
import { defineConfig } from "vite";

import { steps } from "./src/lib/plugins/steps/index.ts";
// import { videos } from "./src/lib/plugins/videos/index.ts";

export default defineConfig({
	resolve: {
		alias: {
			"content-collections": "./.content-collections/generated",
			$blog: path.resolve(import.meta.dirname, "./content/posts"),
		},
	},
	plugins: [
		svelteDevtools(),
		mdsvex({
			plugins: [
				steps(),
				// videos()
			],
			components: "./src/lib/markdown.js",
			extensions: [".svx", ".md"],
		}),

		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes("node_modules")
						? undefined
						: true,
				// experimental: {
				//     async: true,
				// },
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),
		}),
		contentCollections(),
	],
	devtools: {
		apply: "serve",
		clientAuth: false,
		builtinDevTools: false,
		// builtinDevTools: {
		// 	terminals: false, // or { shell: '/bin/zsh' }
		// 	integrations: {
		// 		oxc: false,
		// 		vite: false,
		// 		vitest: false,
		// 		rolldown: false,
		// 	},
		// },
	},
});
