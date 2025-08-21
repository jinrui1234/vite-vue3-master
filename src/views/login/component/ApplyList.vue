<template>
  <div>
    <el-dialog :model-value="visible" width="900px" title="申请列表" :show-close="true" :close-on-click-modal="false" @close="handleClose">
      <div class="apply-container"></div>
      <el-table :data="dataMap.list" style="width: 100%" v-loading="dataMap.loading">
        <el-table-column prop="name" label="联系人" />
        <el-table-column prop="phone" label="联系电话" />
        <el-table-column prop="email" label="企业邮箱" />
        <el-table-column prop="address" label="企业地址" />
        <el-table-column prop="account" label="账号" />
        <el-table-column label="营业执照" width="100" align="center">
          <template #default="scope">
            <el-button type="primary" :icon="View" circle @click="previewLicense(scope.row.business_license)" size="small" />
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="注册时间" />
        <el-table-column prop="status" label="审核状态">
          <template #default="scope">
            <span>{{ STATESMAN[scope.row?.status] }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center">
          <template #default="scope">
            <el-button type="primary" size="small" v-show="scope.row?.status === 1" @click="handleApprove(scope.row)">通过</el-button>
            <el-button type="danger" size="small" v-show="scope.row?.status === 1" @click="openRejectDialog(scope.row)">拒绝</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="dataMap.currentPage"
          v-model:page-size="dataMap.pageSize"
          :page-sizes="[10, 20, 50]"
          :total="dataMap.total"
          layout="total, sizes, prev, pager, next"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
      <el-dialog v-model="previewVisible" title="营业执照预览" width="1200px">
        <img :src="previewImageUrl" class="preview-image" />
      </el-dialog>
    </el-dialog>

    <!-- 拒绝原因弹窗 -->
    <el-dialog v-model="dataMap.rejectDialogVisible" title="拒绝原因" width="500px" @close="resetRejectForm">
      <el-form label-width="80px">
        <el-input v-model="dataMap.reason" type="textarea" placeholder="请输入拒绝原因" :rows="4" maxlength="15" show-word-limit />
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dataMap.rejectDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleRejectConfirm">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import { View } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { registerListAjax, registerAuthAjax } from '@/api/auth'
import { Message } from '@/utils/message'

const STATESMAN = {
  1: '审核中',
  2: '已通过',
  3: '已拒绝',
}
const emit = defineEmits(['close'])
const props = defineProps({
  visible: {
    type: Boolean,
  },
})

const previewVisible = ref(false)
const previewImageUrl = ref('')

const dataMap = reactive({
  list: [] as any[],
  loading: false,

  currentItem: null, // 当前操作项
  reason: '', // 拒绝原因
  rejectDialogVisible: false,

  currentPage: 1,
  pageSize: 5,
  total: 0,
})

// 预览营业执照
const previewLicense = (url: string) => {
  previewImageUrl.value = url
  previewVisible.value = true
}

// 分页相关
const handleSizeChange = (val: number) => {
  dataMap.pageSize = val
  getRegisterList()
}

const handleCurrentChange = (val: number) => {
  dataMap.currentPage = val
  getRegisterList()
}

// 获取数据
const getRegisterList = () => {
  dataMap.loading = true
  const params = {
    page: dataMap.currentPage,
    limit: dataMap.pageSize,
  }
  registerListAjax(params)
    .then((res: any) => {
      const { code, msg, data } = res || {}
      if (code === 0) {
        dataMap.list = data?.list ?? []
        dataMap.total = data?.count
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

// 同意
const handleApprove = (row) => {
  dataMap.currentItem = row
  edit(true)
}

// 打开拒绝弹窗
const openRejectDialog = (row: any) => {
  dataMap.currentItem = row
  dataMap.rejectDialogVisible = true
}

// 确认拒绝
const handleRejectConfirm = () => {
  if (!dataMap.reason) {
    ElMessage.error('请填写拒绝原因')
    return
  }
  edit(false)
  resetRejectForm()
}

// 关闭拒绝原因弹窗
const resetRejectForm = () => {
  dataMap.rejectDialogVisible = false
  dataMap.reason = ''
}

// 权限编辑
const edit = (status: boolean) => {
  const params = {
    user_id: dataMap.currentItem?.user_id,
    status: status ? 2 : 3, // 2-通过 3-拒绝
    msg: dataMap.reason,
  }
  registerAuthAjax(params)
    .then((res: any) => {
      const { code, msg } = res || {}
      if (code === 0) {
        Message('success', '操作成功!')
        getRegisterList()
      } else {
        Message('error', msg)
      }
    })
    .catch((e) => {
      Message('error', e)
    })
}

// 关闭弹窗/取消
const handleClose = () => {
  emit('close')
}

// 监听visible变化
watch(
  () => props.visible,
  (val) => {
    if (val) {
      getRegisterList()
    }
  },
  { immediate: true }
)
</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 12px;
  .el-dialog__title {
    font-weight: bold;
  }
}

.apply-container {
  padding: 0px 20px;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.preview-image {
  width: 100%;
  height: auto;
}

:deep(.el-table th) {
  font-weight: bold;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
