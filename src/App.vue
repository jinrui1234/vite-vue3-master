<template>
  <div class="app-container">
    <!-- 左侧导航栏 -->
    <LeftNav v-if="!noShow && !!getShowNav()" @login="loginHandle" @reset="dataMap.resetVisible = true" @apply="dataMap.applyVisible = true" />

    <!-- 登陆 -->
    <Login :visible="dataMap.visible" @close="loginClose" />

    <!-- 注册 -->
    <Register :visible="dataMap.registerVisible" @close="dataMap.registerVisible = false" />

    <!-- 修改密码 -->
    <ResetPassword :visible="dataMap.resetVisible" @close="dataMap.resetVisible = false" />

    <!-- 申请列表 -->
    <ApplyList :visible="dataMap.applyVisible" @close="dataMap.applyVisible = false" />

    <!-- key 防止前后跳转同一个路由，页面不刷新 -->
    <RouterView :key="route.fullPath" />
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, onBeforeUnmount, computed } from 'vue'
import { useRoute } from 'vue-router'
import eventBus from '@/utils/mitt'

import LeftNav from '@/component/LeftNav.vue'
import Login from '@/views/login/index.vue'
import Register from '@/views/login/component/Register.vue'
import ResetPassword from '@/views/login/component/ResetPassword.vue'
import ApplyList from '@/views/login/component/ApplyList.vue'

const route = useRoute()

const dataMap = reactive({
  noShow: false,
  visible: false,
  registerVisible: false,
  resetVisible: false,
  applyVisible: false,
})

const noShow = computed(() => {
  return ['Pdf', 'PurePdf', 'WeekPdf'].includes(route.name) && !Number(route.query?.isHistory)
})

const getShowNav = () => {
  return !window.location?.href?.includes('/agreement')
}

const loginHandle = () => {
  if (!dataMap.visible) dataMap.visible = true
}

const loginClose = (type: string) => {
  dataMap.visible = false
  if (type === 'register') dataMap.registerVisible = true
}

onMounted(() => {
  eventBus.on('loginHandle', loginHandle)
})

onBeforeUnmount(() => {
  eventBus.off('loginHandle', loginHandle)
})
</script>

<style scoped lang="less">
.app-container {
  width: 100%;
  height: 100%;
  // min-width: 1440px;
}
</style>
