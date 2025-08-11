<template>
  <div class="report-record-wrap">
    <!-- 新建对话/对话记录搜索 -->
    <TopInput />

    <!-- 历史记录 -->
    <div class="history-list">
      <div class="list-item" v-for="el of list" :key="el.name">{{ el.name }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import TopInput from './TopInput.vue'
const list = [
  {
    name: '历史记录',
  },
  {
    name: '历史记录历史记录历史记录历史记录历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
  {
    name: '历史记录',
  },
]
</script>

<style scoped lang="less">
.report-record-wrap {
  width: 200px;
  height: 100%;
  padding: 24px 0px;
  background: #f8fdff;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.history-list {
  width: 100%;
  height: calc(100% - 50px);
  padding: 0px 8px;
  box-sizing: border-box;
  overflow: auto;
  .list-item {
    font-size: 14px;
    line-height: 16px;
    color: #3d3d3d;
    cursor: pointer;
    white-space: nowrap; // 防止文本换行
    overflow: hidden; // 超出部分隐藏
    text-overflow: ellipsis;
  }
  .list-item + .list-item {
    margin-top: 18px;
  }
}
</style>
