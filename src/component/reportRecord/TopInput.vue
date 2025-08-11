<template>
  <div class="top-tool">
    <div class="create-new">
      <img src="@/assets/img/home/add-new-icon.png" alt="" />
      <div>新建对话</div>
    </div>

    <div class="search-wrap">
      <img class="icon" src="@/assets/img/home/search-icon.png" alt="" />
      <input type="text" placeholder="搜索历史记录" />
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="less">
.top-tool {
  display: flex;
  align-items: center;
  margin-bottom: 24px;

  .create-new {
    width: 122px;
    height: 26px;
    border-radius: 16px;
    background: #1465ff;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    img {
      width: 15px;
      height: 15px;
      margin-right: 6px;
    }
    div {
      font-size: 12px;
      line-height: 15px;
      color: #ffffff;
    }
  }

  .search-wrap {
    min-width: 26px;
    height: 26px;
    border-radius: 26px;
    padding: 0 8px;
    box-sizing: border-box;
    background: #ffffff;
    border: 1px solid #e4e7ed;
    display: flex;
    align-items: center;
    justify-content: center;
    input {
      width: 0px;
      padding: 0px;
      outline: none;
      border: none;
    }
    .icon {
      width: 16px;
      height: 16px;
      cursor: pointer;
    }
  }
}
</style>
