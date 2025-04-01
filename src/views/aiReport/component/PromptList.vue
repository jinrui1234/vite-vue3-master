<!-- 模版列表 -->
<template>
  <div class="prompt-wrap">
    <el-popover popper-class="popper-class">
      <template #reference>
        <div class="prompt-item">
          <img src="@/assets/img/report/swich-icon.svg" alt="" />
          <span>{{ promptName }}</span>
        </div>
      </template>
      <template #default>
        <div class="list-wrap">
          <div class="title">模型选择</div>
          <div class="item" v-for="el of PROMPT_LIST" :key="el.id" @click="selectMode(el.id)">
            <img :src="transformToUrl(el.icon)" :style="el.style" />
            <span>{{ el.name }}</span>
          </div>
        </div>
      </template>
    </el-popover>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import useUserStore from '@/store/user'
import { PROMPT_LIST } from '../config'
const userStore = useUserStore()

const promptName = computed(() => {
  const item = PROMPT_LIST.find((el: any) => el.id === userStore.promptId)
  return item?.name || ''
})

// 选中模版
const selectMode = (id: string) => {
  userStore.setPromptId(id)
}

// 路径转换
const transformToUrl = (icon: string) => {
  return new URL(`../../../assets/img/report/${icon}.svg`, import.meta.url).href
}
</script>

<style lang="less" scoped>
.prompt-item {
  height: 25px;
  background: #f0eaea;
  border-radius: 12px;
  padding: 0px 10px;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  img {
    width: 18px;
    height: 18px;
    margin-right: 3px;
  }
  span {
    margin-top: 0.5px;
  }
}

.list-wrap {
  .title {
    font-size: 13px;
    padding-bottom: 3px;
    border-bottom: 1px solid #d8d8d8;
    margin-bottom: 6px;
  }
  .item {
    width: 100;
    height: 20px;
    border-radius: 10px;
    background: #ffffff;
    color: #3d3d3d;
    font-size: 13px;
    font-family: Microsoft YaHei;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    &:hover {
      color: #4277f3;
    }
    span {
      line-height: 20px;
      margin-left: 3px;
    }
  }
  .item + .item {
    margin-top: 10px;
  }
}
</style>
<style>
.popper-class {
  width: 210px !important;
  padding: 10px 12px !important;
  min-width: 0px !important;
}
</style>
