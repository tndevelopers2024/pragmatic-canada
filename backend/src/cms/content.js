import sanitizeHtml from 'sanitize-html'
import { load } from 'cheerio'
import { BLOG_CATEGORIES } from '@pragmatic/shared/blog'

export const slugify = (value) =>
  String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 140)
    .replace(/-$/, '')
const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
function fail(message) {
  throw Object.assign(new Error(message), { status: 400 })
}
export function safeImageUrl(value) {
  const url = text(value, 2000)
  return /^https:\/\/[^\s]+$/i.test(url) ||
    /^\/api\/cms\?resource=media&id=[a-f0-9]{24}$/.test(url) ||
    /^\/images\/[\w./%-]+$/.test(url)
    ? url
    : ''
}
export function cleanContent(html) {
  const sanitized = sanitizeHtml(String(html || '').slice(0, 500_000), {
    allowedTags: [
      'p',
      'br',
      'h2',
      'h3',
      'h4',
      'strong',
      'em',
      'u',
      's',
      'ul',
      'ol',
      'li',
      'blockquote',
      'a',
      'img',
      'figure',
      'figcaption',
      'table',
      'thead',
      'tbody',
      'tr',
      'th',
      'td',
      'hr',
      'sup',
      'sub',
      'div',
      'span'
    ],
    allowedAttributes: {
      a: ['href', 'title'],
      img: ['src', 'alt', 'title', 'width', 'height'],
      th: ['colspan', 'rowspan'],
      td: ['colspan', 'rowspan'],
      ol: ['start']
    },
    allowedSchemes: ['https', 'http', 'mailto', 'tel'],
    allowProtocolRelative: false,
    transformTags: { a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' }) }
  })
  const $ = load(sanitized, null, false)
  $('img').each((_, image) => {
    const src = safeImageUrl($(image).attr('src'))
    if (!src) $(image).remove()
    else $(image).attr('loading', 'lazy')
  })
  const headings = []
  const used = new Set()
  $('h2,h3,h4').each((_, el) => {
    const label = $(el).text().trim()
    const base = slugify(label) || 'section'
    let id = base
    let n = 2
    while (used.has(id)) id = `${base}-${n++}`
    used.add(id)
    $(el).attr('id', id)
    headings.push({ id, text: label, level: el.tagName })
  })
  const plain = $.root().text().replace(/\s+/g, ' ').trim()
  return {
    contentHtml: $.html(),
    headings,
    wordCount: plain ? plain.split(/\s+/).length : 0,
    plain
  }
}
export function normalizePost(body, previous = null, now = new Date()) {
  const title = text(body.title, 220)
  const slug = slugify(body.slug || title)
  if (!title || !slug) fail('Add an article title and a valid URL slug.')
  if (!['draft', 'published', 'archived'].includes(body.status))
    fail('Choose a valid publishing status.')
  const category = BLOG_CATEGORIES.find((c) => c.slug === body.categorySlug)
  if (!category) fail('Choose an article category.')
  const content = cleanContent(body.contentHtml)
  if (body.coverImage && !safeImageUrl(body.coverImage))
    fail('Use an HTTPS image URL or a link from the media library.')
  if (body.status === 'published' && content.wordCount < 10)
    fail('Add article content before publishing (at least 10 words).')
  const publishedAt = new Date(previous?.publishedAt || now)
  if (body.status === 'published' && publishedAt > now) publishedAt.setTime(now.getTime())
  const tags = [
    ...new Set(
      (Array.isArray(body.tags) ? body.tags : [])
        .filter((t) => typeof t === 'string')
        .map((t) => text(t, 60))
        .filter(Boolean)
    )
  ].slice(0, 15)
  return {
    title,
    slug,
    status: body.status,
    category: category.label,
    categorySlug: category.slug,
    categories: [category.label],
    categorySlugs: [category.slug],
    tags,
    excerpt: text(body.excerpt, 700) || content.plain.slice(0, 250),
    contentHtml: content.contentHtml,
    headings: content.headings,
    wordCount: content.wordCount,
    readTime: `${Math.max(1, Math.ceil(content.wordCount / 220))} min read`,
    coverImage: safeImageUrl(body.coverImage),
    coverAlt: text(body.coverAlt, 250),
    author: text(body.author, 150) || 'Meenu Balaji, M.H.Sc',
    reviewer: text(body.reviewer, 150),
    reviewedAt: /^\d{4}-\d{2}-\d{2}$/.test(body.reviewedAt || '') ? body.reviewedAt : '',
    seoTitle: text(body.seoTitle, 120),
    seoDescription: text(body.seoDescription, 320),
    publishedAt: body.status === 'draft' && !previous?.publishedAt ? null : publishedAt,
    postDate: publishedAt.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'Asia/Kolkata'
    }),
    updatedAt: now
  }
}
export function isPublished(post) {
  return post.status === 'published'
}

const publicBlogTextFields = ['title', 'excerpt', 'seoTitle', 'seoDescription', 'author', 'reviewer', 'coverAlt', 'category']

function canadianNutritionCopy(text) {
  if (typeof text !== 'string') return text
  return text
    .replace(/\bAmerican Journal of Clinical Nutrition\b/gi, 'Am J Clin Nutr')
    .replace(/\bEuropean Journal of Clinical Nutrition\b/gi, 'Eur J Clin Nutr')
    .replace(/ESPEN practical guideline: clinical nutrition in inflammatory bowel disease/gi, 'ESPEN practical guideline on nutrition in inflammatory bowel disease')
    .replace(/\b(?:registered[\s\u2010-\u2014-]+)?clinical[\s\u2010-\u2014-]+((?:gut[\s\u2010-\u2014-]+health[\s\u2010-\u2014-]+)?nutrition(?:ists?|al)?)\b/gi, (phrase, label) =>
      /^[A-Z]/.test(phrase) ? label[0].toUpperCase() + label.slice(1) : label
    )
    .replace(/\broot[\s\u2010-\u2014-]+cause[\s\u2010-\u2014-]+diagnos(?:tic[\s-]+review|is|es|tics?)\b/gi, (phrase) =>
      /^[A-Z]/.test(phrase) ? 'Nutrition review' : 'nutrition review'
    )
    .replace(/identifying root causes and correcting gut function rather than repeated food restriction cycles/gi, 'understanding food tolerance and developing practical dietary strategies')
}

// Match the original imported wording in CMS records created before the Canadian price update.
const legacyBlogPriceCopy = {
  "best-sports-nutritionist-in-chennai": [
    ["Plans with Pragmatic Nutrition start at ₹8,500, and Meenu", "At the time of publication, plans with Pragmatic Nutrition started at the equivalent of about C$131.41. Meenu"],
  ],
  "how-to-choose-the-best-gut-health-nutritionist-in-india": [
    ["Pragmatic Nutrition offers personalised plans starting at ₹7499 per month, including", "At the time of publication, Pragmatic Nutrition offered personalised plans starting at the equivalent of about C$115.93 per month, including"],
  ],
  "mcas": [
    ["Plans start at ₹6,500.", "At the time of publication, plans started at the equivalent of about C$100.49."],
  ],
  "glp-1-side-effects": [
    ["Generics now cost roughly ₹1,300 to ₹4,200 a month", "At the time of publication, Indian generics cost roughly C$20.10 to C$64.93 a month in Canadian dollars"],
    ["Branded semaglutide had cost ₹10,850 to ₹16,400 a month", "Branded semaglutide in India had cost the equivalent of about C$167.74 to C$253.54 a month"],
  ],
  "tofu-vs-paneer-protein": [
    ["₹200-₹300/kg", "Approx. C$3.09–C$4.64/kg"],
    ["₹300-₹400/kg", "Approx. C$4.64–C$6.18/kg"],
  ],
  "the-ultimate-guide-to-pea-protein-powder": [
    ["₹2,697.47", "about C$41.70"],
    ["₹1,599", "about C$24.72"],
    ["₹645", "about C$9.97"],
    ["₹617", "about C$9.54"],
    ["₹276", "about C$4.27"],
    ["₹1,094.40", "about C$16.92"],
  ],
}

export function canadianBlogPost(post) {
  const copy = { ...post }
  for (const field of publicBlogTextFields) {
    if (typeof copy[field] === 'string') copy[field] = canadianNutritionCopy(copy[field])
  }
  for (const field of ['tags', 'categories']) {
    if (Array.isArray(copy[field])) copy[field] = copy[field].map(canadianNutritionCopy)
  }
  if (Array.isArray(copy.headings)) {
    copy.headings = copy.headings.map(heading => ({ ...heading, text: canadianNutritionCopy(heading.text) }))
  }
  if (copy.contentHtml) {
    const priceSourceSlug = copy.slug === 'vagus-nerve' ? 'mcas' : copy.slug
    const priceReplacements = Object.hasOwn(legacyBlogPriceCopy, priceSourceSlug) ? legacyBlogPriceCopy[priceSourceSlug] : []
    // Two imported articles split the affected wording across inline elements.
    const html = copy.contentHtml
      .replace(/\bclinical\s+(?=<a\b[^>]*>gut health nutritionist<\/a>)/gi, '')
      .replace(/A study published in (<a\b[^>]*><em><u>)The Journal of Clinical Nutritio(<\/u><\/em><\/a>)<em>n<\/em>/gi, 'A $1study$2')
    const $ = load(html, null, false)
    let changed = html !== copy.contentHtml
    $('*').add($.root()).contents().each((_, node) => {
      if (node.type !== 'text') return
      const replacement = priceReplacements.reduce(
        (copy, [original, converted]) => copy.replaceAll(original, () => converted),
        canadianNutritionCopy(node.data)
      )
      if (replacement === node.data) return
      node.data = replacement
      changed = true
    })
    $('[alt], [title]').each((_, node) => {
      for (const attribute of ['alt', 'title']) {
        const value = $(node).attr(attribute)
        const replacement = canadianNutritionCopy(value)
        if (replacement === value) continue
        $(node).attr(attribute, replacement)
        changed = true
      }
    })
    if (changed) copy.contentHtml = $.html()
  }
  return copy
}

export function publicPost(post, full = false) {
  const {
    _id,
    revisions,
    revision,
    createdBy,
    updatedBy,
    aliases,
    createdAt,
    status,
    reservedSlugs,
    ...safe
  } = post
  void revisions
  void revision
  void createdBy
  void updatedBy
  void aliases
  void createdAt
  void status
  void reservedSlugs
  if (!full) {
    delete safe.contentHtml
    delete safe.headings
  }
  return canadianBlogPost({ ...safe, id: _id?.toString() })
}
