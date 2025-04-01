<template>
  <div>
    <!-- 事件概述 -->
    <template v-if="dataMap.weekMainPrompt">
      <LabelWrap title="近期重点舆情" style="margin-top: 10px" :disabled="!isStop" @re-submit="reSubmit('weekly_summarize_jinqizhongdian', $event)" />
      <div class="prompt" v-html="marked(dataMap.weekMainPrompt)"></div>
    </template>

    <!-- 处置建议 -->
    <template v-if="dataMap.weekFeelingPrompt">
      <LabelWrap title="网络情感感知" style="margin-top: 10px" :disabled="!isStop" @re-submit="reSubmit('weekly_summarize_wangluoqinggan', $event)" />
      <div class="prompt" v-html="marked(dataMap.weekFeelingPrompt)"></div>
    </template>

    <!-- 风险预警 -->
    <template v-if="dataMap.weekHotPrompt">
      <LabelWrap
        title="全市一周热点关注"
        style="margin-top: 10px"
        :disabled="!isStop"
        @re-submit="reSubmit('weekly_summarize_yizhouredian', $event)"
      />
      <div class="prompt" v-html="marked(dataMap.weekHotPrompt)"></div>
    </template>

    <!-- 历史处置 -->
    <template v-if="dataMap.weekWarningPrompt">
      <LabelWrap title="近期重点预警" style="margin-top: 10px" :isShowBtn="false" @re-submit="reSubmit('weekly_summarize_jinqiyujing', $event)" />
      <div class="prompt" v-html="marked(dataMap.weekWarningPrompt)"></div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, onBeforeUnmount } from 'vue'
import { marked } from 'marked'
import { useWatermark } from '@/utils/waterMark'
import { deleteLastChar } from '@/utils/util'
import { PROMPT_PROP } from '../config'
import { getReportPromptAjax } from '@/api/home'

import LabelWrap from '../component/LabelWrap.vue'

const emit = defineEmits(['statusOperate'])
const prop = defineProps({
  isStop: {
    type: Boolean,
  },
})

const { setWatermark, clearWatermark } = useWatermark()
let webWorker = new Worker(new URL('../worker.js', import.meta.url), {
  type: 'module',
})
const dataMap = reactive({
  keyWord: '',
  url: '',

  // 近期重点舆情
  weekMainPrompt: '',
  // 网络情感感知
  weekFeelingPrompt: '',
  // 全市一周热点关注
  weekHotPrompt: '',
  // 近期重点预警
  weekWarningPrompt: '',

  // 停止生成
  isStop: true,
  loading: false,
})

// 重置
const reset = () => {
  dataMap.keyWord = ''
}

// 提交
const searchClick = async (param: any) => {
  reset()
  const { keyWord, url } = param
  dataMap.keyWord = keyWord
  dataMap.url = url
  try {
    await getReportPrompt({ type: 'weekly_summarize_jinqizhongdian' })

    await getReportPrompt({ type: 'weekly_summarize_wangluoqinggan' })

    await getReportPrompt({ type: 'weekly_summarize_yizhouredian' })

    await getReportPrompt({ type: 'weekly_summarize_jinqiyujing' })

    statusOperateClick(true, false)
  } catch (error) {
    statusOperateClick(true, false)
    console.error('发生错误3:', error)
  }
}

// 获取Prompt结果
const getReportPrompt = async ({ type, regenerate = false, instruction = '', previous_report = '' }: any) => {
  const param: any = {
    type,
    prompt: dataMap.keyWord,
    url: dataMap.url,
    yanpan_type: '',
    version: 'V2',
    regenerate,
    instruction,
    previous_report,
  }

  try {
    const response = await getReportPromptAjax(param)
    if (!response.body) return
    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let promptText = ''
    let outText = ''
    let finished = false

    // while循环获取字符串
    while (!finished && !prop.isStop) {
      try {
        const { done, value } = await reader.read()
        if (done) {
          finished = true
          dataMap[PROMPT_PROP[type]] = deleteLastChar(outText)
        } else {
          // 字节流转字符串
          const newText = decoder.decode(value, { stream: true })
          const num = promptText?.length
          promptText = promptText + newText

          for (let i = num; i < promptText.length; i++) {
            outText = deleteLastChar(outText) + promptText.charAt(i) + '|'
            dataMap[PROMPT_PROP[type]] = outText
            await delayTimeClick()
          }
        }
      } catch (error) {
        console.error('发生错误1:', error)
      }
    }
    if (prop.isStop) throw new Error('停止生成了')
  } catch (error: any) {
    console.error('发生错误2:', error)
    throw new Error(error)
  }
}

// 延时器
const delayTimeClick = () => {
  return new Promise((resolve) => {
    webWorker.postMessage({})
    webWorker.onmessage = () => {
      resolve(true)
    }
  })
}

// 重新提交
const reSubmit = async (type: string, text: string) => {
  const param = {
    type: type,
    regenerate: true,
    instruction: text,
    previous_report: dataMap[PROMPT_PROP[type]],
  }
  try {
    statusOperateClick(false)
    dataMap[PROMPT_PROP[type]] = '|'
    await getReportPrompt(param)
    statusOperateClick(true)
  } catch (error) {
    statusOperateClick(true)
    console.error('重新提交失败:', error)
  }
}

// 状态操作
const statusOperateClick = (isStop?: boolean, loading?: boolean) => {
  emit('statusOperate', isStop, loading)
}

onMounted(() => {
  setWatermark()
})

onBeforeUnmount(() => {
  clearWatermark()
  reset()
  if (webWorker) {
    webWorker.terminate()
    webWorker = null
  }
})

defineExpose({
  dataMap,
  searchClick,
  reset,
})
</script>

<style scoped lang="less">
.prompt {
  font-family: 'Source Han Sans CN', sans-serif;
  font-size: 15px;
  font-weight: 350;
  line-height: 24px;
  color: #05073b;

  :deep(p) {
    margin: 0 !important;
    text-indent: 2em;
  }

  :deep(h1) {
    margin: 8px 0;
  }

  :deep(h2) {
    margin: 8px 0;
  }

  :deep(h3) {
    margin: 8px 0;
    font-weight: normal !important;
  }

  :deep(h4) {
    margin: 6px 0;
  }

  :deep(h5) {
    margin: 4px 0;
    font-size: 15px;
  }

  :deep(ol) {
    padding-left: 32px !important;
    margin: 0;

    p {
      margin: 0 !important;
      text-indent: 0 !important;
    }
  }

  :deep(ul) {
    padding-left: 32px !important;
    margin: 0;

    p {
      margin: 0 !important;
      text-indent: 0 !important;
    }
  }
}
</style>
