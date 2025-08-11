<template>
  <div class="home-container">
    <!-- 左侧导航栏 -->
    <LeftNav />
    <div class="right-container">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
import LeftNav from './component/LeftNav.vue'
</script>

<style scoped lang="less">
.home-container {
  width: 100%;
  height: 100%;
  font-family: Microsoft YaHei;
  background-color: #f5f5f5;
  display: flex;
}
.right-container {
  width: calc(100% - 200px);
  height: 100%;
  background-color: #f5f5f5;
}
</style>
