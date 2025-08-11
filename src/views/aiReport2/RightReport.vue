<template>
  <div class="right-report-wrap">
    <Slogan />

    <InputBox />
  </div>
</template>

<script setup lang="ts">
import Slogan from './component/Slogan.vue'
import InputBox from './component/InputBox.vue'
</script>

<style scoped lang="less">
.right-report-wrap {
  flex: 1;
  height: 100%;
  background: #f5f5f5;
  padding: 180px 0px 62px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
