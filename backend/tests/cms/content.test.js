import test from 'node:test'
import assert from 'node:assert/strict'
import { cleanContent, normalizePost, publicPost, slugify, isPublished } from '../../src/cms/content.js'
import { hashPassword, verifyPassword } from '../../src/cms/auth.js'

const body = {
  title: 'A practical guide',
  categorySlug: 'gut-health',
  status: 'draft',
  contentHtml: '<p>A useful article with practical advice for readers and their families.</p>'
}
test('content removes executable HTML and unsafe images and generates unique heading IDs', () => {
  const result = cleanContent(
    '<script>alert(1)</script><h2>Start here</h2><h2>Start here</h2><a href="javascript:alert(1)" onclick="bad()">Read</a><img src="data:text/html,bad" onerror="bad()"><p>Helpful content</p>'
  )
  assert.doesNotMatch(result.contentHtml, /script|onclick|onerror|javascript:|data:text/)
  assert.deepEqual(
    result.headings.map((h) => h.id),
    ['start-here', 'start-here-2']
  )
  assert.ok(result.wordCount > 0)
})
test('normalization derives excerpt and reading time and requires real publish content', () => {
  const post = normalizePost({ ...body, status: 'published', tags: ['Fibre', 'Fibre'] })
  assert.equal(post.slug, 'a-practical-guide')
  assert.equal(
    post.excerpt,
    'A useful article with practical advice for readers and their families.'
  )
  assert.deepEqual(post.tags, ['Fibre'])
  assert.throws(
    () => normalizePost({ ...body, status: 'published', contentHtml: '<p>Too short</p>' }),
    /content/
  )
  assert.throws(
    () => normalizePost({ ...body, status: 'scheduled', publishedAt: 'invalid' }),
    /publishing status/
  )
  assert.throws(() => normalizePost({ ...body, categorySlug: 'anything' }), /category/)
  assert.equal(slugify('Food & café — a guide!'), 'food-cafe-a-guide')
})
test('only explicitly published articles are public', () => {
  assert.equal(isPublished({ status: 'published' }), true)
  assert.equal(isPublished({ status: 'draft' }), false)
  assert.equal(isPublished({ status: 'archived' }), false)
  assert.equal(isPublished({ status: 'scheduled', publishedAt: '2000-01-01T00:00:00Z' }), false)
})
test('public Canadian blog wording preserves article links, heading IDs and the original copy', () => {
  const post = {
    ...body,
    slug: 'clinical-nutrition-guide',
    title: 'Clinical Nutrition Guide',
    excerpt: 'See our root-cause diagnostic review.',
    contentHtml: '<h2 id="clinical-nutrition">Clinical Nutrition</h2><p><a href="/clinical-nutrition">Clinical Nutrition</a> in the <em>American Journal of Clinical Nutrition</em></p><p>As a clinical <a href="/gut-health">gut health nutritionist</a>.</p>',
    headings: [{ id: 'clinical-nutrition', text: 'Clinical Nutrition', level: 'h2' }],
  }
  const original = structuredClone(post)
  const published = publicPost(post, true)
  assert.equal(published.slug, post.slug)
  assert.equal(published.title, 'Nutrition Guide')
  assert.equal(published.excerpt, 'See our nutrition review.')
  assert.deepEqual(published.headings, [{ id: 'clinical-nutrition', text: 'Nutrition', level: 'h2' }])
  assert.match(published.contentHtml, /href="\/clinical-nutrition">Nutrition<\/a>/)
  assert.match(published.contentHtml, /<em>Am J Clin Nutr<\/em>/)
  assert.match(published.contentHtml, /As a <a href="\/gut-health">gut health nutritionist<\/a>/)
  assert.deepEqual(post, original)
})
test('public Canadian blog copy converts legacy prices in the imported articles', () => {
  const post = {
    ...body,
    slug: 'vagus-nerve',
    contentHtml: '<p><a href="/gut-health">Learn more</a>. Plans start at ₹6,500.</p>'
  }
  const published = publicPost(post, true)
  assert.equal(published.contentHtml, '<p><a href="/gut-health">Learn more</a>. At the time of publication, plans started at the equivalent of about C$100.49.</p>')
  assert.equal(publicPost({ ...post, slug: 'another-article' }, true).contentHtml, post.contentHtml)
  assert.equal(publicPost(published, true).contentHtml, published.contentHtml)
  assert.match(post.contentHtml, /₹6,500/)
})
test('passwords have salted hashes and constant length verification', async () => {
  const one = await hashPassword('a-long-test-password')
  const two = await hashPassword('a-long-test-password')
  assert.notEqual(one, two)
  assert.equal(await verifyPassword('a-long-test-password', one), true)
  assert.equal(await verifyPassword('wrong-password', one), false)
})
