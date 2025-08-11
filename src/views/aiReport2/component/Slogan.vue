<template>
  <div class="slogan-wrap">
    <img src="@/assets/img/home/slogan-logo-icon.png" alt="" />
    <div class="slogan">
      <div class="title">您好，我是你的舆情研判智能助手</div>
      <div class="tip">作为你的智能帮手，我既能做舆情研判又能自动撰写报告，为你答疑解惑。</div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="less">
.slogan-wrap {
  display: flex;
  align-items: center;
  img {
    width: 60px;
    height: 60px;
    margin-right: 15px;
  }
}

.slogan {
  .title {
    font-size: 21px;
    font-weight: bold;
    line-height: 24px;
    color: #3d3d3d;
  }
  .tip {
    font-size: 15px;
    line-height: 16px;
    color: #676d8f;
    margin-top: 10px;
  }
}
</style>
