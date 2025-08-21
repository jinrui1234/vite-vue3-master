<!-- /src/views/login/component/Register.vue -->
<template>
  <div>
    <el-dialog :model-value="visible" width="560px" title="用户注册" :show-close="true" :close-on-click-modal="false" @close="handleClose">
      <div class="register-container">
        <el-form :model="registerForm" :rules="registerRules" ref="registerFormRef" label-width="90px">
          <el-form-item label="联系人:" prop="name">
            <el-input v-model="registerForm.name" placeholder="请输入联系人姓名" />
          </el-form-item>

          <el-form-item label="联系电话:" prop="phone">
            <el-input v-model.number="registerForm.phone" placeholder="请输入联系电话" />
          </el-form-item>

          <el-form-item label="企业邮箱:" prop="email">
            <el-input v-model="registerForm.email" placeholder="请输入企业邮箱" />
          </el-form-item>

          <el-form-item label="企业地址:" prop="address">
            <el-input v-model="registerForm.address" placeholder="请输入企业地址" />
          </el-form-item>

          <el-form-item label="账号:" prop="account">
            <el-input v-model="registerForm.account" placeholder="请输入账号" />
          </el-form-item>

          <el-form-item label="密码:" prop="pwd">
            <el-input v-model="registerForm.pwd" type="password" placeholder="请输入密码" show-password />
          </el-form-item>

          <el-form-item label="确认密码:" prop="confirmPwd">
            <el-input v-model="registerForm.confirmPwd" type="password" placeholder="请再次输入密码" show-password />
          </el-form-item>

          <el-form-item label="验证码:" prop="code">
            <div class="sms-code-container">
              <el-input v-model="registerForm.code" placeholder="请输入短信验证码" />
              <el-button class="sms-code-btn" :disabled="dataMap.smsCodeDisabled" @click="sendSmsCode">
                {{ dataMap.smsCodeText }}
              </el-button>
            </div>
          </el-form-item>

          <el-form-item label="营业执照:" prop="business_license">
            <el-upload
              class="license-uploader"
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :on-change="handleLicenseUpload"
              accept=".jpg,.jpeg,.png"
            >
              <div class="license-upload-area">
                <img v-if="registerForm.businessLicenseUrl" :src="registerForm.businessLicenseUrl" class="license-preview" />
                <template v-else>
                  <el-icon class="license-uploader-icon"><Plus /></el-icon>
                  <div class="upload-text">点击上传营业执照</div>
                  <div class="upload-hint">支持JPG/PNG/JPEG格式，大小不超过2MB</div>
                </template>
              </div>
            </el-upload>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button type="primary" @click="submitRegister" :loading="dataMap.loading">注册</el-button>
          <el-button @click="handleClose">取消</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import CryptoJS from 'crypto-js'
import { Plus } from '@element-plus/icons-vue'
import type { UploadFile } from 'element-plus'
import { Message } from '@/utils/message'
import { registerAjax, getCodeAjax } from '@/api/auth'
import OssUploader from '@/utils/oss'

const emit = defineEmits(['close'])
defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
})

const registerFormRef = ref()

const dataMap = reactive({
  loading: false,

  smsCodeDisabled: false,
  smsCodeCountdown: 0,
  smsCodeText: '获取验证码',

  codeRequestId: '',
})

const registerForm = reactive({
  name: '',
  phone: '',
  address: '',
  email: '',
  account: '',
  pwd: '',
  confirmPwd: '',
  code: '', // 添加短信验证码字段
  business_license: null as UploadFile | null,
  businessLicenseUrl: '',
})

const validatePhone = (rule: any, value: string, callback: any) => {
  if (!value) {
    callback(new Error('请输入联系电话'))
  } else if (!/^1[3-9]\d{9}$/.test(value)) {
    callback(new Error('请输入正确的手机号码'))
  } else {
    callback()
  }
}

const validateEmail = (rule: any, value: string, callback: any) => {
  if (!value) {
    callback(new Error('请输入企业邮箱'))
  } else {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(value)) {
      callback(new Error('请输入正确的企业邮箱'))
    } else {
      callback()
    }
  }
}

const validatePassword = (rule: any, value: string, callback: any) => {
  if (!value) {
    callback(new Error('请输入密码'))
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
    callback(new Error('请再次输入密码'))
  } else if (value !== registerForm.pwd) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

// 添加账号不能包含中文的校验规则
const validateAccount = (rule: any, value: string, callback: any) => {
  if (!value) {
    callback(new Error('请输入账号'))
  } else if (value.length < 4) {
    callback(new Error('账号长度不能少于4位'))
  } else if (/[\u4e00-\u9fa5]/.test(value)) {
    callback(new Error('账号不能包含中文字符'))
  } else {
    callback()
  }
}

const registerRules = {
  name: [{ required: true, message: '请输入联系人姓名', trigger: 'change' }],
  phone: [{ required: true, validator: validatePhone, trigger: 'change' }],
  email: [{ required: true, validator: validateEmail, trigger: 'change' }],
  address: [{ required: true, message: '请输入企业地址', trigger: 'change' }],
  account: [{ required: true, validator: validateAccount, trigger: 'change' }],
  pwd: [{ required: true, validator: validatePassword, trigger: 'change' }],
  confirmPwd: [{ required: true, validator: validateConfirmPassword, trigger: 'change' }],
  code: [
    { required: true, message: '请输入短信验证码', trigger: 'change' },
    { min: 6, max: 6, message: '验证码为6位数字', trigger: 'change' },
  ], // 添加短信验证码验证规则
  business_license: [{ required: true, message: '请上传营业执照', trigger: 'change' }],
}

// 上传
const handleLicenseUpload = (file: UploadFile) => {
  const isImageOrPdf = ['image/jpeg', 'image/jpg', 'image/png'].includes(file.raw?.type || '')
  const isLt5M = (file.raw?.size || 0) / 1024 / 1024 < 5

  if (!isImageOrPdf) {
    Message('error', '营业执照只能是 JPG/PNG/JPEG 格式!')
    return false
  }

  if (!isLt5M) {
    Message('error', '营业执照大小不能超过 5MB!')
    return false
  }

  registerForm.business_license = file
  registerForm.businessLicenseUrl = URL.createObjectURL(file.raw!)
  return true
}

// 添加发送短信验证码方法
const sendSmsCode = () => {
  // 验证手机号是否已填写且格式正确
  if (!registerForm.phone) {
    Message('error', '请先填写联系电话')
    return
  }

  if (!/^1[3-9]\d{9}$/.test(registerForm.phone)) {
    Message('error', '请输入正确的手机号码')
    return
  }

  getCodeAjax({ phone: registerForm.phone })
    .then((res: any) => {
      const { code, msg, data } = res || {}
      if (code === 0) {
        Message('success', '验证码已发送至您的手机')
        dataMap.codeRequestId = data?.request_id
        startCountdown()
      } else {
        Message('error', msg)
      }
    })
    .catch((err: any) => {
      Message('error', err.message)
    })
}

// 开始倒计时
const startCountdown = () => {
  dataMap.smsCodeDisabled = true
  dataMap.smsCodeCountdown = 60
  dataMap.smsCodeText = `${dataMap.smsCodeCountdown}秒后重新获取`

  const countdownTimer = setInterval(() => {
    dataMap.smsCodeCountdown--
    if (dataMap.smsCodeCountdown > 0) {
      dataMap.smsCodeText = `${dataMap.smsCodeCountdown}秒后重新获取`
    } else {
      clearInterval(countdownTimer)
      dataMap.smsCodeDisabled = false
      dataMap.smsCodeText = '获取验证码'
    }
  }, 1000)
}

// 注册 账号和手机号是唯一的，不可重复
const submitRegister = () => {
  registerFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      if (!dataMap.codeRequestId) {
        Message('error', '请先获取验证码')
        return
      }
      const imageUrl = await getOssLink()
      if (!imageUrl) return
      dataMap.loading = true
      const { account, pwd, name, phone, email, address, code } = registerForm || {}
      const params = {
        account,
        name,
        phone,
        email,
        address,
        code,
        business_license: imageUrl,
        pwd: CryptoJS.MD5(pwd).toString(),
        request_id: dataMap.codeRequestId,
      }
      registerAjax(params)
        .then((res: any) => {
          const { code, msg } = res || {}
          if (code === 0) {
            Message('success', '提交成功！注册审核结果将通过短信通知，请注意查收。', { duration: 5000 })
            handleClose()
          } else if (code === 1017) {
            Message('error', '验证码已过期，请重新发送')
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

// 获取OSS上传链接
const getOssLink = async () => {
  const uploader = new OssUploader()
  const file = registerForm.business_license?.raw
  const imageUrl = await uploader.uploadImage(file, 'apply/')
  return imageUrl
}

// 取消
const handleClose = () => {
  emit('close')
  registerFormRef.value?.resetFields()
  registerForm.businessLicenseUrl = ''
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

.register-container {
  padding: 0px 20px;
}

.license-uploader {
  :deep(.el-upload) {
    width: 100%;
  }
}

.license-upload-area {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  padding: 20px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
  background-color: #fafafa;
  text-align: center;

  &:hover {
    border-color: #409eff;
    background-color: #f5f9ff;
  }

  .license-uploader-icon {
    font-size: 48px;
    color: #8c939d;
    margin-bottom: 10px;
  }

  .upload-text {
    color: #606266;
    font-size: 14px;
    margin-bottom: 6px;
  }

  .upload-hint {
    color: #909399;
    font-size: 12px;
  }
}

.license-preview {
  max-width: 100%;
  max-height: 180px;
  display: block;
  margin: 0 auto;
}

.sms-code-container {
  display: flex;
  gap: 10px;

  .sms-code-btn {
    flex-shrink: 0;
  }
}
</style>
