import { error } from "@sveltejs/kit";
import { allPosts } from "content-collections";

import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ params }) => {
    const post = allPosts.find((post) => post._meta.path == params.slug);

    if (!post) {
        error(404, "Page not found");
    }

    // 🔽 import is handled by mdsvex preprocessor
    if (post._meta.extension === "svx") {
        if (post._meta.directory !== ".") {
            // Sub-folders. One level deep. Any deeper then this also fails.
            const Post = (await import(`$blog/${post._meta.path}/index.svx`))
                .default;
            return {
                Post,
                post,
            };
        }

        const Post = (await import(`$blog/${post._meta.path}.svx`)).default;

        return {
            post,
            Post,
        };
    }

    return { post };
};
