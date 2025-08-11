<template>
  <div class="left-nav-wrap">
    <div class="logo-wrap">
      <img src="@/assets/img/home/logo.png" alt="" />
      <span>智能研判</span>
    </div>

    <div class="split-line"></div>

    <div class="nav-list">
      <div class="nav" v-for="el of NAV_LIST" :key="el.name">
        <div class="icon">
          <img :src="transformToUrl(el.icon)" alt="" />
        </div>
        <span>{{ el.name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const NAV_LIST = [
  {
    name: '对话',
    icon: 'report-nav-icon.png',
    path: '/',
  },
  {
    name: '发现',
    icon: 'tool-nav-icon.png',
    path: '/',
  },
  {
    name: '中台',
    icon: 'platform-nav-icon.png',
    path: '/',
  },
  {
    name: '舆情大屏',
    icon: 'screen-nav-icon.png',
    path: '/',
  },
]

const transformToUrl = (icon: string) => {
  return new URL(`../../assets/img/home/${icon}`, import.meta.url).href
}
</script>

<style scoped lang="less">
.left-nav-wrap {
  width: 60px;
  height: 100%;
  background: #0679ff;
  color: #ffffff;
  padding: 15px 0px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.logo-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  img {
    width: 36px;
    height: 36px;
    margin-bottom: 6px;
  }
  span {
    font-weight: bold;
  }
}

.split-line {
  width: 36px;
  height: 1px;
  background: #d8d8d8;
  margin: 16px 0px 30px;
}

.nav-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  .nav {
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    .icon {
      width: 33px;
      height: 33px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      &:hover {
        background: hsla(0, 0%, 100%, 0.1);
      }
      img {
        width: 22px;
        height: 22px;
      }
    }
  }
  .nav + .nav {
    margin-top: 20px;
  }
}
</style>
