import { allPosts } from "content-collections";

import type { PageLoad } from "./$types";

export const load: PageLoad = async () => {
	const posts = allPosts.toSorted(({ date: aDate }, { date: bDate }) =>
		Temporal.PlainDate.compare(bDate, aDate),
	);

	return { posts };
};
