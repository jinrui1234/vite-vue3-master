import { getStorage, clearStorage } from '@/utils/localStorage'
import eventBus from '@/utils/mitt'
import useUserStore from '@/store/user'

// 检查token是否存在
export const isExistence = () => {
  const refresh_token = getStorage('refresh_token')
  const userStore = useUserStore()
  if (!refresh_token) {
    userStore.resetUserInfo()
    clearStorage()
    eventBus.emit('loginHandle')
    return false
  }
  return true
}
