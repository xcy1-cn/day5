<template>
  <div>
    <!-- 2. 在使用组件时，组件标签内填入内容 -->
    <!-- <MyDialog><p>唱跳rap篮球</p></MyDialog>
    <MyDialog></MyDialog> -->

    <!-- 定制具名slot -->
     <!-- 1.直接写v-slot： -->
    <MyDialog>
      <template v-slot:header>
        <h3>友情提示</h3>
      </template>
      <template v-slot:content>
        <div>唱跳rap篮球</div>
      </template>
      <template v-slot:footer>
        <button>确认</button>
        <button>取消</button>
      </template>
    </MyDialog>

    <!-- 2.# === v-slot: -->
    <MyDialog>
      <template #content>
        <div>唱跳rap篮球</div>
      </template>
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