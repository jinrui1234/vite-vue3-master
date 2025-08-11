<template>
  <div class="left-nav-wrap">
    <!-- logo -->
    <div class="logo-wrap">
      <img src="@/assets/img/home/platform-icon.png" alt="" />
      <span>舆情中台</span>
    </div>

    <!-- 菜单 -->
    <div class="menu-wrap">
      <div class="menu-item" v-for="item in MENU_LIST" :key="item.name">
        <img class="nav-icon" :src="transformToUrl(item.icon)" alt="" />
        <div>{{ item.name }}</div>
        <img class="arrow-icon" src="@/assets/img/home/right-arrow-icon.png" alt="" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const MENU_LIST = [
  {
    name: '热搜榜',
    icon: 'platform-collection-icon.png',
    path: '/',
  },
  {
    name: '实时热点',
    icon: 'platform-real-icon.png',
    path: '/',
  },
  {
    name: '舆情报告',
    icon: 'platform-report-icon.png',
    path: '/',
  },
  {
    name: '历史热点',
    icon: 'platform-history-icon.png',
    path: '/',
  },
]
const transformToUrl = (icon: string) => {
  return new URL(`../../../assets/img/home/${icon}`, import.meta.url).href
}
</script>

<style scoped lang="less">
.left-nav-wrap {
  width: 200px;
  height: 100%;
  background: #3146d3;
}

.logo-wrap {
  height: 62px;
  font-size: 20px;
  font-weight: bold;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  img {
    width: 30px;
    height: 30px;
    margin-right: 14px;
  }
}

.menu-wrap {
  width: 100%;
  .menu-item {
    height: 48px;
    padding: 0 20px;
    cursor: pointer;
    display: flex;
    justify-content: flex-start;
    align-items: center;

    &:hover {
      background: #4055fd;
    }

    div {
      cursor: pointer;
      font-size: 14px;
      line-height: 20px;
      color: #ffffff;
    }

    img {
      width: 16px;
      height: 16px;
    }

    .nav-icon {
      margin-right: 8px;
    }

    .arrow-icon {
      margin-left: auto;
      justify-self: flex-end;
    }
  }
}
</style>
