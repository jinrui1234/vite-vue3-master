import { RouteRecordRaw, createWebHashHistory, createRouter } from 'vue-router'
import eventBus from '@/utils/mitt'
import { isMobile } from '@/utils/util'
import { getStorage, clearStorage } from '@/utils/localStorage'
import useUserStore from '@/store/user'

import Home from '@/views/home/index.vue'
import Platform from '@/views/platform/index.vue'

const routes: Array<RouteRecordRaw> = [
  { path: '/', redirect: '/aiReport' },

  { path: '/oldReportList', name: 'OldReportList', component: () => import('@/views/oldReportList/index.vue') },

  { path: '/aiReport', name: 'AiReport', component: () => import('@/views/aiReport/index.vue') },

  { path: '/report', name: 'Report', component: () => import('@/views/report/index.vue') },

  { path: '/collect', name: 'Collect', component: () => import('@/views/collect/index.vue') },

  { path: '/list', name: 'List', component: () => import('@/views/list/index.vue') },

  { path: '/detail', name: 'Detail', component: () => import('@/views/detail/index.vue') },

  { path: '/cusDetail', name: 'CusDetail', component: () => import('@/views/cusDetail/index.vue') },

  { path: '/pdf', name: 'Pdf', component: () => import('@/views/pdf/Pdf.vue') },

  { path: '/purePdf', name: 'PurePdf', component: () => import('@/views/pdf/PurePdf.vue') },

  { path: '/weekPdf', name: 'WeekPdf', component: () => import('@/views/pdf/WeekPdf.vue') },

  { path: '/agreement', name: 'Agreement', component: () => import('@/views/agreement/index.vue') },

  { path: '/aiReport2', name: 'AiReport2', component: () => import('@/views/aiReport2/index.vue') },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    redirect: '/home/aiReport2',
    children: [{ path: 'aiReport2', name: 'AiReport2', component: () => import('@/views/aiReport2/index.vue') }],
  },
  {
    path: '/platform',
    name: 'Platform',
    component: Platform,
    // redirect: '/platform/aiReport2',
    children: [],
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

// 路由权限控制
const white = ['/aiReport', '/pdf', '/purePdf', '/weekPdf', '/agreement']
let isFirst = true
router.beforeEach((to, from, next) => {
  if (isFirst && isMobile()) {
    next(false)
    isFirst = false
    const url = import.meta.env.VITE_H5_URL
    window.location.replace(url)
    return
  }
  const refresh_token = getStorage('refresh_token')
  if (!!refresh_token) {
    next()
  } else {
    if (white.indexOf(to.path) !== -1) {
      next()
      return
    }
    const userStore = useUserStore()
    userStore.resetUserInfo()
    clearStorage()
    eventBus.emit('loginHandle')
    next(false)
  }
})

export default router
