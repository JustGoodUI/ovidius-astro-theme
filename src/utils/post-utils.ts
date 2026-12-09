import { type CollectionEntry, getCollection } from 'astro:content';

// Draft posts are included in development and left out of production builds
export async function getPublishedPosts() {
    const posts = await getCollection('blog');
    return posts.filter((post) => import.meta.env.DEV || !post.data.draft).sort(sortPostsByDateDesc);
}

export function sortPostsByDateDesc(postA: CollectionEntry<'blog'>, postB: CollectionEntry<'blog'>) {
    return new Date(postB.data.publishDate).getTime() - new Date(postA.data.publishDate).getTime();
}
