import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import ChineseView from './views/ChineseView.vue'
import MathView from './views/MathView.vue'
import EnglishView from './views/EnglishView.vue'
import './style.css'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/chinese', component: ChineseView },
    { path: '/math', component: MathView },
    { path: '/english', component: EnglishView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

createApp(App).use(router).mount('#app')
