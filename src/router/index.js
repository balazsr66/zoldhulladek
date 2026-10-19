import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '@pages/landing.vue'
import PrivacyPage from '@pages/Privacy.vue'

const homeMeta = {
  title: 'Bozótirtás és telektisztítás Budapest | ÖkoRendszer',
  description: 'Bozótirtás, telektisztítás Budapesten és környékén távirányítású géppel. A zöldhulladék elszállítása egyeztetés szerint. Kérj ajánlatot!',
}

const routes = [
  {
    name: 'index',
    path: '/',
    component: LandingPage,
    meta: homeMeta,
  },
  {
    name: 'privacy',
    path: '/adatvedelmi-tajekoztato',
    component: PrivacyPage,
    meta: {
      title: 'Adatvédelmi tájékoztató | ÖkoRendszer',
      description: 'Tájékoztató az ÖkoRendszer weboldalán történő kapcsolatfelvétel és ajánlatkérés során kezelt személyes adatokról.',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.afterEach((to) => {
  const title = to.meta.title || homeMeta.title
  const description = to.meta.description || homeMeta.description
  const canonicalUrl = `https://zoldhulladek.com${to.path}`

  document.title = title

  const descriptionMeta = document.querySelector('meta[name="description"]')
  if (descriptionMeta) descriptionMeta.setAttribute('content', description)

  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', canonicalUrl)

  const openGraph = {
    'og:title': title,
    'og:description': description,
    'og:url': canonicalUrl,
  }
  Object.entries(openGraph).forEach(([property, content]) => {
    const meta = document.querySelector(`meta[property="${property}"]`)
    if (meta) meta.setAttribute('content', content)
  })

  const twitterTitle = document.querySelector('meta[name="twitter:title"]')
  const twitterDescription = document.querySelector('meta[name="twitter:description"]')
  if (twitterTitle) twitterTitle.setAttribute('content', title)
  if (twitterDescription) twitterDescription.setAttribute('content', description)
})

export default router
