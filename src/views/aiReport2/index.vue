<template>
  <div class="new-report-container">
    <LeftReport />
    <RightReport />
  </div>
</template>

<script setup lang="ts">
import LeftReport from './LeftReport.vue'
import RightReport from './RightReport.vue'
</script>

<style scoped lang="less">
.new-report-container {
  width: 100%;
  height: 100%;
  display: flex;
}
</style>
