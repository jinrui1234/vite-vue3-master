<template>
  <div class="pdf-container">
    <div class="title">模版示例:</div>
    <div class="pdf-item" v-for="el of list" :key="el.title" @click="jumpPage(el)">
      <img src="@/assets/img/report/pdf-icon.png" alt="" />
      <span>{{ el.title }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { isExistence } from '@/utils/tokenIsExistence'
import { PDF_OBJ } from '../config'

const router = useRouter()
const prop = defineProps({
  modeId: {
    type: String,
  },
})

const list = computed(() => {
  return PDF_OBJ[prop.modeId]
})

// 跳转历史报告详情页
const jumpPage = ({ name, id }: any) => {
  if (!isExistence()) return
  const url = router.resolve({
    name: name,
    query: {
      id: id,
      isHistory: 1,
      modeId: prop.modeId,
    },
  })
  window.open(url.href, '_blank')
}
</script>

<style scoped lang="less">
.pdf-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  position: absolute;
  bottom: -46px;
  left: 0px;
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

.pdf-item {
  border-radius: 40px;
  font-size: 13px;
  background: #b8d9fe;
  color: #3d3d3d;
  padding: 6px 12px;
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
.pdf-item + .pdf-item {
  margin-left: 12px;
}
</style>
