<template>
  <div class="sample-list-wrap">
    <div class="title">模版示例:</div>
    <div class="list-item" v-for="el of LIST" :key="el.title">
      <img src="@/assets/img/home/pdf-icon.png" alt="" />
      <span>{{ el.title }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const LIST = [
  {
    title: '示例1',
    icon: 'tool-judge-icon',
  },
  {
    title: '示例2',
    icon: 'tool-assay-icon',
  },
]
</script>

<style scoped lang="less">
.sample-list-wrap {
  padding: 0px 20px;
  margin: 20px 0px 0px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.title {
  font-size: 16px;
  line-height: 20px;
  background: linear-gradient(90deg, #9482f8 0%, #4277f3 82%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
  margin-right: 8px;
}

.list-item {
  border-radius: 40px;
  font-size: 13px;
  background: #ffffff;
  color: #3d3d3d;
  padding: 6px 12px;
  margin-right: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover {
    opacity: 0.85;
  }
  img {
    width: 18px;
    height: 18px;
    margin-right: 4px;
  }
}
</style>
