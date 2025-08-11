<template>
  <div class="tool-list-wrap">
    <div class="list-item" v-for="item in TOOL_LIST" :key="item.name">
      <img :src="transformToUrl(item.icon)" alt="" />
      <span>{{ item.name }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const transformToUrl = (icon: string) => {
  return new URL(`../../../assets/img/home/${icon}.png`, import.meta.url).href
}
const TOOL_LIST = [
  {
    name: '前端研判',
    icon: 'tool-judge-icon',
  },
  {
    name: '舆情分析',
    icon: 'tool-assay-icon',
  },
  {
    name: '周报',
    icon: 'tool-week-icon',
  },
]
</script>

<style scoped lang="less">
.tool-list-wrap {
  padding: 0px 20px;
  margin: 30px 0px 16px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.list-item {
  height: 32px;
  border-radius: 45px;
  background: #ffffff;
  font-size: 12px;
  box-sizing: border-box;
  margin-right: 18px;
  padding: 0px 15px;
  border: 1px solid #e4e7ed;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 18px;
    height: 18px;
    margin-right: 5px;
  }
}
</style>
