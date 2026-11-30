import path from "node:path";

import contentCollections from "@content-collections/vite";
import adapter from "@sveltejs/adapter-auto";
import { sveltekit } from "@sveltejs/kit/vite";
import { svelteDevtools } from "@sveltejs/vite-devtools-svelte";
// import { page_data } from '@mdsvex/plugin-page-data';
// import { external_links } from '@mdsvex/plugin-external-links';
// import { toc } from '@mdsvex/plugin-toc';
// import { anchors } from '@mdsvex/plugin-anchors';
// import { figures } from '@mdsvex/plugin-figures';
// import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { mdsvex } from "mdsvex";
import { defineConfig } from "vite";

import { steps } from "./src/lib/plugins/steps/index.ts";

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
			// heading_ids: true,
			// unwrap_images: true,
			// plugins: [code_blocks(), figures(), anchors(), toc(), external_links(), page_data()]
			plugins: [steps()],
			extensions: [".svx", ".md"],
		}),

		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes("node_modules")
						? undefined
						: true,
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),
		}),
		contentCollections(),
	],
	devtools: { apply: "serve", clientAuth: true },
});
