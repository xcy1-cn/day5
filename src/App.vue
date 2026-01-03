<template>
  <div>
    <h1 v-change>自定义指令</h1>
    <input v-focus ref="inp" type="text">
  </div>
</template>

<script>
export default {
  // mounted () {
  //   this.$refs.inp.focus()
  // }

  //ref绑定方法
  // mounted(){
  //   this.$refs.inp.focus()
  // },

  //局部注册方法
  //el : v-方法的调用者
  directives:{
    focus:{
      inserted(el){
        el.focus()
      }
    },
    change:{
      inserted(el){
        el.innerHTML = '唱跳rap篮球'
      }
    }
  }

}
</script>

<style></style>