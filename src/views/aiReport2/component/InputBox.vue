<template>
  <div class="input-wrap">
    <!-- 模版集 -->
    <ToolList />

    <!-- 输入框 -->
    <div class="input-box">
      <!-- 模版简介 -->
      <div class="sum">舆情研判：智能专业的研判系统</div>
      <!-- 输入框 -->
      <el-input
        type="textarea"
        v-model="dataMap.textareaValue"
        placeholder="请输入您关注的舆情主题或者事件描述，可以输入文本、链接"
        @keydown="handleEnterKey"
      />
      <!-- 提交按钮 -->
      <div class="submit-btn">
        <img src="@/assets/img/home/submit-icon.png" alt="" />
        <span>提交</span>
      </div>
    </div>

    <!-- 模版示例 -->
    <SampleList />
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import ToolList from './ToolList.vue'
import SampleList from './SampleList.vue'
const dataMap = reactive({
  textareaValue: '',
})

const handleEnterKey = () => {}
</script>

<style scoped lang="less">
.input-box {
  width: 960px;
  //   height: 40px;
  // padding: 0px 62px 0px 20px;
  overflow: hidden;
  border-radius: 15px;
  background: #ffffff;
  box-sizing: border-box;
  border: 1px solid #5655e3;
  position: relative;

  .sum {
    font-size: 14px;
    background: #f7f8fc;
    border-radius: 20px 20px 0 0;
    padding: 15px 15px 15px 20px;
  }

  :deep(.el-textarea__inner) {
    min-height: 24px !important;
    max-height: 96px;
    width: 100%;
    padding: 8px 76px 8px 20px;
    font-size: 14px;
    color: #222329;
    border-radius: 12px;
    box-shadow: none;
  }
}

.submit-btn {
  width: 62px;
  height: 24px;
  border-radius: 16px;
  color: #4568ff;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #def0fe;
  position: absolute;
  bottom: 10px;
  right: 10px;
  img {
    width: 12px;
    height: 12px;
    margin-right: 4px;
  }
}
</style>
