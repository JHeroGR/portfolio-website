import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore'
import { db } from '@/firebase'

function normalizeCategory(category) {
  switch (category) {
    case 1:
    case '1':
      return 'Development'
    case 2:
    case '2':
      return 'Design'
    default:
      return category || 'Uncategorized'
  }
}

function normalizeSections(sections) {
  if (!sections) return []

  const sectionList = Array.isArray(sections)
    ? sections
    : sections.heading || sections.content
      ? [sections]
      : Object.values(sections)

  return sectionList.map((section) => ({
    ...section,
    heading: section.heading || '',
    content: Array.isArray(section.content)
      ? section.content
      : section.content
        ? [section.content]
        : []
  }))
}

function normalizePost(id, data) {
  return {
    ...data,
    id,
    slug: typeof data.slug === 'string' && data.slug ? data.slug : id,
    category: normalizeCategory(data.category),
    sections: normalizeSections(data.sections)
  }
}

export async function getBlogPosts() {
  const snapshot = await getDocs(collection(db, 'blogposts'))
  return snapshot.docs.map((postDoc) => normalizePost(postDoc.id, postDoc.data()))
}

export async function getBlogPost(slug) {
  const postSnapshot = await getDoc(doc(db, 'blogposts', slug))
  if (postSnapshot.exists()) {
    return normalizePost(postSnapshot.id, postSnapshot.data())
  }

  const matchingPosts = await getDocs(
    query(collection(db, 'blogposts'), where('slug', '==', slug))
  )
  const matchingPost = matchingPosts.docs[0]
  return matchingPost
    ? normalizePost(matchingPost.id, matchingPost.data())
    : null
}
