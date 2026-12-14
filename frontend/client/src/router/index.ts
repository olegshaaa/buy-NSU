import { createRouter, createWebHistory } from 'vue-router'
import SearchPage from '../pages/SearchPage.vue'
import FavoritesPage from '../pages/FavoritesPage.vue'
import CreateListingPage from '../pages/CreateListingPage.vue'
import ListingPage from '../pages/ListingPage.vue'
import MyListingsPage from '../pages/MyListingsPage.vue'
import ProfilePage from '../pages/ProfilePage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'search', component: SearchPage, meta: { tab: 'search' } },
    { path: '/favorites', name: 'favorites', component: FavoritesPage, meta: { tab: 'favorites' } },
    { path: '/new', name: 'create', component: CreateListingPage, meta: { tab: 'create' } },
    { path: '/profile', name: 'profile', component: ProfilePage, meta: { tab: 'profile' } },
    { path: '/my-listings', name: 'my-listings', component: MyListingsPage, meta: { tab: 'profile' } },
    { path: '/listings/:id', name: 'listing', component: ListingPage, meta: { tab: 'search' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export { router }
export default router