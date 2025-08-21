import OSS from 'ali-oss' // 如果使用 npm
import { Message } from '@/utils/message'
import { getOssParamAjax } from '@/api/auth'

export default class OssUploader {
  client: any
  policy: any
  constructor() {
    this.client = null
    this.policy = null // 可以根据需要设置上传策略
  }

  /**
   * 从您自己的后端获取 STS 临时凭证
   * @returns {Promise<Object>} 包含 STS 凭证的响应
   */
  async fetchStsToken() {
    try {
      const res: any = await getOssParamAjax()
      const { code, msg, data } = res || {}
      if (code === 0) {
        return data
      } else {
        throw new Error(msg)
      }
    } catch (error: any) {
      throw new Error(error)
    }
  }

  /**
   * 初始化 OSS 客户端
   */
  async initOssClient() {
    try {
      const sts = await this.fetchStsToken()
      this.client = new OSS({
        // 重要：替换为您的 Bucket 所在的实际地域
        region: 'oss-cn-shanghai',
        // 重要：替换为您的 Bucket 名称
        bucket: 'renshengdaoshi',

        // 使用 STS 临时凭证
        accessKeyId: sts?.access_key_id,
        accessKeySecret: sts?.access_key_secret,
        stsToken: sts?.security_token,

        // 推荐：设置超时时间
        timeout: '60s',
      })
    } catch (error: any) {
      throw new Error(error)
    }
  }

  /**
   * 上传图片文件
   * @param {File} file - 要上传的文件对象 (来自 input[type=file])
   * @param {String} [dir='uploads/'] - OSS 上的存储目录
   * @returns {Promise<String>} 返回上传后文件的 URL
   */
  async uploadImage(file: any, dir = 'uploads/') {
    try {
      if (!this.client) {
        await this.initOssClient()
      }

      // 1. 生成 OSS 上的唯一文件名， 使用时间戳 + 随机数 + 原始文件名
      const timestamp = Date.now()
      const randomString = Math.random().toString(36).substr(2, 5)
      const originalName = file.name
      // 提取文件扩展名
      const ext = originalName.substring(originalName.lastIndexOf('.'))
      // 构建 OSS Key (路径 + 文件名)
      const objectKey = `${dir}${timestamp}-${randomString}${ext}`

      // 2. put方法返回一个包含 objectURL 等信息的对象
      const result = await this.client.put(objectKey, file)

      console.log('上传成功:', result)

      const url = 'https://img.renshengdaoshi.com/' + result?.name

      return url
    } catch (error: any) {
      Message('error', '图片上传失败')
      throw new Error(error)
    }
  }

  // 在销毁客户端前，先取消可能的请求
  destroyClient() {
    if (this.client) this.client = null
  }
}
