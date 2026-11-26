import { useMemo } from 'react'
import { BLOG_CATEGORIES } from '@pragmatic/shared/blog'
import { BLOG_POSTS as RAW_BLOG_POSTS } from '../data/blogPosts'

// Pre-sorted once at module level (most recent first)
const BLOG_POSTS = [...RAW_BLOG_POSTS].sort(
  (a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0)
)

export function useBlogPosts() {
  const categories = useMemo(
    () =>
      BLOG_CATEGORIES.map((category) => ({
        ...category,
        count: BLOG_POSTS.filter((post) => post.categorySlugs?.includes(category.slug)).length
      })),
    []
  )
  return { posts: BLOG_POSTS, loading: false, error: '', categories }
}

// Article content is loaded lazily from the static JSON files bundled in src/data/blog/
export async function fetchArticle(slug, signal) {
  // Dynamic import so Vite only loads the JSON for the article being viewed
  try {
    const mod = await import(`../data/blog/${slug}.json`)
    const article = mod.default
    if (signal?.aborted) throw Object.assign(new Error('AbortError'), { name: 'AbortError' })
    return article
  } catch (err) {
    if (err.name === 'AbortError') throw err
    // File not found → 404
    throw Object.assign(
      new Error('The article could not be loaded. Please try again.'),
      { status: 404 }
    )
  }
}
