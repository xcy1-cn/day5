<template>
  <div>
    <!-- 2. 在使用组件时，组件标签内填入内容 -->
    <MyDialog>
      <!-- <div>你确认要删除么</div> -->
       <p>唱跳rap篮球</p>
       <p>唱跳rap篮球</p>
       <p>唱跳rap篮球</p>
    </MyDialog>

    <MyDialog>
      <!-- <p>你确认要退出么</p> -->
    </MyDialog>
  </div>
</template>

<script>
import MyDialog from './components/dialog/MyDialog.vue';
export default {
  data() {
    return {

    }
  },
  components: {
    MyDialog
  }
}
</script>

<style>
body {
  background-color: #b3b3b3;
}
</style>