<!-- 模版列表 -->
<template>
  <div class="mode-wrap">
    <div :class="['mode-item', modeId === el.id ? 'active' : '']" v-for="el of MODE_LIST" :key="el.id" @click="selectMode(el.id)">
      <img :src="transformToUrl(el.icon, el.id)" alt="" />
      <span>{{ el.name }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MODE_LIST } from '../config'
const emit = defineEmits(['selectMode'])
const prop = defineProps({
  modeId: {
    type: String,
  },
})

// 选中模版
const selectMode = (id: string) => {
  emit('selectMode', id)
}

// 路径转换
const transformToUrl = (url: string, id?: string) => {
  const icon = prop.modeId === id ? url + '-s' : url
  return new URL(`../../../assets/img/report/${icon}.png`, import.meta.url).href
}
</script>

<style lang="less" scoped>
.mode-wrap {
  display: flex;
  position: absolute;
  top: -46px;
  left: 0px;
  .mode-item {
    height: 34px;
    border-radius: 10px;
    background: #ffffff;
    padding: 0px 15px;
    color: #3d3d3d;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    &.active {
      background: linear-gradient(114deg, #9482f8 14%, #4277f3 88%);
      color: #fff;
    }
    img {
      width: 24px;
      height: 24px;
    }
    span {
      font-family: Microsoft YaHei;
      font-size: 15px;
      line-height: 22px;
      margin-left: 4px;
      margin-top: 1px;
    }
  }
  .mode-item + .mode-item {
    margin-left: 12px;
  }
}
</style>
