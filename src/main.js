import Vue from 'vue'
import App from './App.vue'

Vue.config.productionTip = false

//全局注册
// Vue.directive('focus', {
//   //inserted 会在指令所在的元素被插入到页面时触发
//   inserted(el){
//     console.log(el);
//     el.focus()
//   }
// })

Vue.directive('focus', {
  inserted(el) {
    el.focus()
  }
})

new Vue({
  render: h => h(App),
}).$mount('#app')
