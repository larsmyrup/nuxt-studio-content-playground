import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  studio: {
    // Git repository configuration (owner and repo are required)
    repository: {
      provider: 'github', // 'github' or 'gitlab'
      owner: 'your-username', // your GitHub/GitLab username or organization
      repo: 'your-repo', // your repository name
      branch: 'main', // the branch to commit to (default: 'main')
    }
  },
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**',
    }),
  },
})
