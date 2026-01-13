import Vue from 'vue'
import App from './App.vue'
import VueRouter from 'vue-router'

import Find from './views/Find.vue'
import MyMusic from './views/MyMusic.vue'
import Friend from './views/Friend.vue'

Vue.use(VueRouter)
const router = new VueRouter({
  routes: [{
      path: '/Find',
      component: Find
    },
    {
      path: '/MyMusic',
      component: MyMusic
    },
    {
      path: '/Friend',
      component: Friend
    },
  ]
})

Vue.config.productionTip = false

//全局注册
Vue.directive('focus', {
  inserted(el) {
    el.focus()
  }
})

new Vue({
  render: h => h(App),
  router
}).$mount('#app')