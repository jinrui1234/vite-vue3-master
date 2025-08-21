<!-- /src/views/login/component/Register.vue -->
<template>
  <div>
    <el-dialog :model-value="visible" width="550px" title="修改密码" :show-close="true" :close-on-click-modal="false" @close="handleClose">
      <div class="reset-container">
        <el-form :model="registerForm" :rules="registerRules" ref="resetFormRef" label-width="90px">
          <el-form-item label="账号:">
            <el-input :model-value="account" :disabled="true" />
          </el-form-item>

          <el-form-item label="旧密码:" prop="old_pwd">
            <el-input v-model="registerForm.old_pwd" type="password" placeholder="请输入旧密码" show-password />
          </el-form-item>

          <el-form-item label="新密码:" prop="new_pwd">
            <el-input v-model="registerForm.new_pwd" type="password" placeholder="请输入新密码" show-password />
          </el-form-item>

          <el-form-item label="确认密码:" prop="password">
            <el-input v-model="registerForm.password" type="password" placeholder="请再次输入新密码" show-password />
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button type="primary" @click="handleConfirm" :loading="dataMap.loading">确认</el-button>
          <el-button @click="handleClose">取消</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import CryptoJS from 'crypto-js'
import useUserStore from '@/store/user'
import { Message } from '@/utils/message'
import { changePwdAjax } from '@/api/auth'

const userStore = useUserStore()
const emit = defineEmits(['close'])
defineProps({
  visible: {
    type: Boolean,
  },
})

const resetFormRef = ref()

const dataMap = reactive({
  loading: false,
})

const registerForm = reactive({
  old_pwd: '',
  new_pwd: '',
  password: '',
})

const account = computed(() => {
  return userStore.userInfo?.name
})

const validatePassword = (rule: any, value: string, callback: any) => {
  if (!value) {
    callback(new Error('请输入'))
  } else if (value.length < 6) {
    callback(new Error('密码长度不能少于6位'))
  } else {
    // 检查密码复杂度：包含数字、大写字母、小写字母、特殊字符中的至少三种
    const patterns = [
      /[0-9]/, // 数字
      /[A-Z]/, // 大写字母
      /[a-z]/, // 小写字母
      /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/, // 特殊字符
    ]

    const matchedCount = patterns.filter((pattern) => pattern.test(value)).length

    if (matchedCount < 3) {
      callback(new Error('密码必须包含数字、大写字母、小写字母、特殊字符中的至少三种'))
    } else {
      callback()
    }
  }
}

const validateConfirmPassword = (rule: any, value: string, callback: any) => {
  if (!value) {
    callback(new Error('请输入'))
  } else if (value !== registerForm.new_pwd) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const registerRules = {
  old_pwd: [{ required: true, message: '请输入', trigger: 'change' }],
  new_pwd: [{ required: true, validator: validatePassword, trigger: 'change' }],
  password: [{ required: true, validator: validateConfirmPassword, trigger: 'change' }],
}

// 注册
const handleConfirm = () => {
  resetFormRef.value?.validate((valid: boolean) => {
    if (valid) {
      dataMap.loading = true
      const { old_pwd, new_pwd } = registerForm || {}
      const params = {
        old_pwd: CryptoJS.MD5(old_pwd).toString(),
        new_pwd: CryptoJS.MD5(new_pwd).toString(),
      }
      changePwdAjax(params)
        .then((res: any) => {
          const { code, msg } = res || {}
          if (code === 0) {
            Message('success', '修改成功!')
            handleClose()
          } else {
            Message('error', msg)
          }
        })
        .catch((err: any) => {
          Message('error', err.message)
        })
        .finally(() => {
          dataMap.loading = false
        })
    }
  })
}

// 取消
const handleClose = () => {
  emit('close')
  resetFormRef.value?.resetFields()
}
</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 12px;
  .el-dialog__title {
    font-weight: bold;
  }

  .el-form-item {
    margin-bottom: 20px;
  }
}

.reset-container {
  padding: 0px 20px;
}
</style>
