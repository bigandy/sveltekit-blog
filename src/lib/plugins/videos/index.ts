import type { Bundle } from "mdsvex/compile";
export function videos(): Bundle {
    return {
        name: "videos",
        module: "#lib/plugins/videos/directives.ts",
        directives: {
            videos: {},
            video: {},
        },
    };
}
