<template>
    <div class="left-nav">
      <ul>
        <li @click="goTo('/')">
          <i class="icon iconfont icon-qian"></i>
          <div>收银</div>
        </li>
        <li @click="goTo('/animation')">
          <i class="icon el-icon-magic-stick"></i>
          <div>动画</div>
        </li>
        <li>
          <i class="icon iconfont icon-dianpu"></i>
          <div>店铺</div>
        </li>
        <li>
          <i class="icon iconfont icon-huiyuan"></i>
          <div>会员</div>
        </li>
        <li>
          <i class="icon iconfont icon-shezhi"></i>
          <div>设置</div>
        </li>
      </ul>
    </div>
</template>

<script>
    export default {
        name: "leftNav",
        methods: {
          goTo(path) {
            this.$router.push(path)
          }
        }
    }
</script>

<style scoped>
  .left-nav{
    color: #fff;
    font-size: 10px;
    height: 100%;
    background-color: #1D6CE0;
    float: left;
    width: 5%;
  }
  .iconfont{
    font-size: 24px;
  }
  .left-nav ul{
    padding: 0px;
    margin: 0px;
  }
  .left-nav li{
    list-style: none;
    text-align: center;
    border-bottom: 1px solid #20a0ff;
    padding: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  .left-nav li:hover{
    background-color: #20a0ff;
    transform: scale(1.05);
  }
</style>
