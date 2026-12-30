<template>
  <main class="blog-page py-5">
    <div class="container">
      <header class="text-start mb-5">
        <p class="blog-page__eyebrow">Journal</p>
        <h1 class="display-5 fw-bold">Writing for thoughtful product experiences.</h1>
        <p class="lead">
          This blog layout combines a simple content model, semantic routes, and a clear reading flow for future articles.
        </p>
      </header>

      <section v-if="featuredPost" class="featured-card mb-5 p-4 rounded-4 shadow-sm">
        <div class="row g-4 align-items-center">
          <div class="col-lg-8 text-start">
            <p class="small text-uppercase mb-2">Featured article</p>
            <h2 class="h3 fw-semibold">{{ featuredPost.title }}</h2>
            <p class="mb-3">{{ featuredPost.excerpt }}</p>
            <router-link
              class="btn btn-outline-primary"
              :to="{ name: 'blog-detail', params: { slug: featuredPost.slug } }"
            >
              Read article
            </router-link>
          </div>
          <div class="col-lg-4 text-start">
            <p class="mb-1"><strong>Category:</strong> {{ featuredPost.category }}</p>
            <p class="mb-1"><strong>Read time:</strong> {{ featuredPost.readTime }}</p>
            <p class="mb-0"><strong>Published:</strong> {{ featuredPost.publishedAt }}</p>
          </div>
        </div>
      </section>

      <section class="row row-cols-1 row-cols-md-2 g-4 mb-5">
        <div v-for="bp in blogposts" :key="bp.slug" class="col">
          <BlogCardComponent :post="bp" />
        </div>
      </section>

      <p v-if="loading" class="text-start">Loading articles…</p>
      <p v-else-if="error" class="text-start text-danger">{{ error }}</p>
      <p v-else-if="blogposts.length === 0" class="text-start">No articles have been published yet.</p>

      <section class="text-start architecture-card p-4 rounded-4 shadow-sm">
        <h2 class="h4 fw-semibold">About this journal</h2>
        <ul class="mt-3 mb-0">
          <li>Articles are loaded from the blogposts collection in Firestore.</li>
          <li>Each article has its own route and reading view.</li>
        </ul>
      </section>
    </div>
  </main>
</template>

<script>
import BlogCardComponent from '@/components/BlogCardComponent.vue'
import { getBlogPosts } from '@/data/blogPosts'

export default {
  name: 'BlogView',
  components: {
    BlogCardComponent
  },
  data() {
    return {
      blogposts: [],
      loading: true,
      error: ''
    }
  },
  computed: {
    featuredPost() {
      return this.blogposts.find((post) => post.featured)
    }
  },
  mounted() {
    this.fetchPosts()
  },
  methods: {
    async fetchPosts() {
      this.loading = true
      this.error = ''
      try {
        this.blogposts = await getBlogPosts()
      } catch (error) {
        console.error('Failed to read blogposts:', error)
        this.error = 'Unable to load articles right now. Please try again later.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.blog-page {
  color: var(--app-text);
}

.lead {
  color: var(--app-muted);
}

.blog-page__eyebrow {
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--app-accent);
  font-weight: 700;
}

.featured-card,
.architecture-card {
  background: var(--app-surface);
  border: 1px solid var(--app-border);
}
</style>
