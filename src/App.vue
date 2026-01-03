<template>
  <div>
    <div class="footer_wrap">
      <a href="/#/Find">发现音乐</a>
      <a href="/#/MyMusic">我的音乐</a>
      <a href="/#/Friend">朋友</a>
    </div>
    <div class="top">
      <!-- router output: 路由信息的出口，路径资源展示的标签 -->
      <router-view></router-view>
    </div>
  </div>
</template>

<script>
export default {};
</script>

<style>
body {
  margin: 0;
  padding: 0;
}

.footer_wrap {
  position: relative;
  left: 0;
  top: 0;
  display: flex;
  width: 100%;
  text-align: center;
  background-color: #333;
  color: #ccc;
}

.footer_wrap a {
  flex: 1;
  text-decoration: none;
  padding: 20px 0;
  line-height: 20px;
  background-color: #333;
  color: #ccc;
  border: 1px solid black;
}

.footer_wrap a:hover {
  background-color: #555;
}
</style>