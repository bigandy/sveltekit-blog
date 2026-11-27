import { defineCollection, defineConfig } from '@content-collections/core'
import { compileMarkdown } from '@content-collections/markdown'
import { z } from 'zod'

const Template = {
	FullPage: "full-page",
} as const;

// See https://github.com/colinhacks/zod/discussions/2125#discussioncomment-5202525
function getValues<T extends Record<string, any>>(obj: T) {
	return Object.values(obj) as [(typeof obj)[keyof T]];
}

const postDate = z.coerce.date().transform((postDate: Date) => {
	console.log({postDate})
	const date = Temporal.Instant.from(postDate.toISOString())
		.toZonedDateTimeISO("Europe/Paris")
		.toPlainDate()
		.toString();

	return date;
});

const postSchema = {
	title: z.string(),
	description: z.string().optional(),
	author: z.string().optional(),
	// date: z.coerce.date(),
	date: postDate,
	draft: z.boolean().default(false),
	tags: z.array(z.string().optional()).optional(),
	template: z.enum(getValues(Template)).optional(),
	bskyPostId: z.string().optional(),
	atUri: z.string().optional(),
	content: z.string()
};

const posts = defineCollection({
  name: 'posts',
  directory: 'content/posts',
  include: ['*.md', '*.svx', '*.mdx'],
  schema: z.object(postSchema),
  transform: async (document, context) => {
    const html = await compileMarkdown(context, document)

    return {
      ...document,
      id: document._meta.path,
      html
    }
  }
})

export default defineConfig({
  content: [posts]
})