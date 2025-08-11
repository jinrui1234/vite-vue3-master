<template>
  <div class="home-container">
    <!-- 左侧导航栏 -->
    <LeftNav />

    <!-- 历史记录 -->
    <ReportRecord />

    <div class="right-container">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
import LeftNav from '@/component/LeftNav/index.vue'
import ReportRecord from '@/component/reportRecord/index.vue'
</script>

<style scoped lang="less">
.home-container {
  width: 100%;
  height: 100%;
  font-family: Microsoft YaHei;
  background-color: #f5f5f5;
  display: flex;
  align-items: flex-start;
}

.right-container {
  flex: 1;
  height: 100%;
  background-color: gray;
}
</style>
