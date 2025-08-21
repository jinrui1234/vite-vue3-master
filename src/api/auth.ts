import request from '@/api/index'

import useUserStore from '@/store/user'

// 登陆
export function loginAjax(param: any) {
  return request({
    url: `/api/common/v1/login`,
    method: 'post',
    data: param,
  })
}

// 注册
export function registerAjax(params: any) {
  return request({
    url: `/api/common/v1/register`,
    method: 'post',
    data: params,
  })
}

// 修改密码
export function changePwdAjax(params: any) {
  return request({
    url: `/api/common/v1/reset/pwd`,
    method: 'post',
    data: params,
  })
}

// 注册申请列表
export function registerListAjax(params: any) {
  return request({
    url: `/api/common/v1/user/list`,
    method: 'get',
    params: params,
  })
}

// 注册审批权限
export function registerAuthAjax(params: any) {
  return request({
    url: `/api/common/v1/user/audit`,
    method: 'post',
    data: params,
  })
}

// 登出
export function loginOutAjax() {
  const userStore = useUserStore()
  return request({
    url: `/api/common/v1/logout`,
    method: 'get',
    params: { user_id: userStore.userInfo?.user_id },
  })
}

// 获取验证码
export function getCodeAjax(param: any) {
  return request({
    url: `/api/common/v1/send/code`,
    method: 'post',
    data: param,
  })
}

// 刷新ticket
export function refreshTicketAjax() {
  const userStore = useUserStore()
  return request({
    url: `/api/common/v1/refresh/ticket`,
    method: 'get',
    params: { user_id: userStore.userInfo?.user_id },
  })
}

// 获取次数
export function getCountAjax() {
  const userStore = useUserStore()
  return request({
    url: `/api/report/v1/user/free_num`,
    method: 'get',
    params: { user_id: userStore.userInfo?.user_id },
  })
}

// 重置次数
export function resetCountAjax() {
  const userStore = useUserStore()
  return request({
    url: `/api/report/v1/user/free_num/save`,
    method: 'post',
    params: { user_id: userStore.userInfo?.user_id },
  })
}

// 获取oss上传参数
export function getOssParamAjax() {
  return request({
    url: `/api/upload/oss_token`,
    method: 'post',
  })
}
