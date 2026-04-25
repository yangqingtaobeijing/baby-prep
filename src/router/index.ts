import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Preconception from '../views/Preconception.vue'
import Pregnancy from '../views/Pregnancy.vue'
import Postpartum from '../views/Postpartum.vue'
import Tools from '../views/Tools.vue'
import Videos from '../views/Videos.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/preconception', component: Preconception },
    { path: '/pregnancy', component: Pregnancy },
    { path: '/postpartum', component: Postpartum },
    { path: '/tools', component: Tools },
    { path: '/videos', component: Videos },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
