<template>
  <div class="animation-demo">
    <h1 class="page-title">Web动画效果演示</h1>

    <!-- CSS过渡动画 -->
    <section class="demo-section">
      <h2>1. CSS过渡动画</h2>
      <div class="demo-container">
        <div class="transition-box" @mouseenter="hover1=true" @mouseleave="hover1=false" :class="{hovered: hover1}">
          悬停变化
        </div>
        <div class="scale-box">悬停放大</div>
        <div class="rotate-box">悬停旋转</div>
      </div>
    </section>

    <!-- CSS关键帧动画 -->
    <section class="demo-section">
      <h2>2. CSS关键帧动画</h2>
      <div class="demo-container">
        <div class="bounce-box">弹跳</div>
        <div class="pulse-box">脉冲</div>
        <div class="shake-box">抖动</div>
        <div class="rotate-infinite-box">无限旋转</div>
      </div>
    </section>

    <!-- Vue过渡效果 -->
    <section class="demo-section">
      <h2>3. Vue过渡效果</h2>
      <div class="demo-container">
        <el-button @click="show = !show" type="primary">切换显示</el-button>
        <transition name="fade">
          <div v-if="show" class="transition-element fade-element">淡入淡出</div>
        </transition>
        <transition name="slide">
          <div v-if="show" class="transition-element slide-element">滑动效果</div>
        </transition>
        <transition name="zoom">
          <div v-if="show" class="transition-element zoom-element">缩放效果</div>
        </transition>
      </div>
    </section>

    <!-- 加载动画 -->
    <section class="demo-section">
      <h2>4. 加载动画</h2>
      <div class="demo-container">
        <div class="spinner"></div>
        <div class="dots-loader">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div class="circle-loader"></div>
      </div>
    </section>

    <!-- 列表动画 -->
    <section class="demo-section">
      <h2>5. 列表过渡动画</h2>
      <div class="demo-container">
        <el-button @click="addItem" type="success">添加项目</el-button>
        <el-button @click="removeItem" type="danger">删除项目</el-button>
        <transition-group name="list" tag="div" class="list-container">
          <div v-for="item in listItems" :key="item.id" class="list-item">
            {{ item.text }}
          </div>
        </transition-group>
      </div>
    </section>

    <!-- 进度条动画 -->
    <section class="demo-section">
      <h2>6. 进度条动画</h2>
      <div class="demo-container">
        <div class="progress-bar">
          <div class="progress-fill" :style="{width: progress + '%'}"></div>
        </div>
        <el-button @click="animateProgress" type="primary">开始动画</el-button>
      </div>
    </section>

    <!-- 卡片翻转 -->
    <section class="demo-section">
      <h2>7. 3D翻转效果</h2>
      <div class="demo-container">
        <div class="flip-card" @click="flipped = !flipped" :class="{flipped: flipped}">
          <div class="flip-card-inner">
            <div class="flip-card-front">
              点击翻转
            </div>
            <div class="flip-card-back">
              背面内容
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 渐变背景动画 -->
    <section class="demo-section">
      <h2>8. 渐变背景动画</h2>
      <div class="demo-container">
        <div class="gradient-bg">
          流动渐变背景
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AnimationDemo',
  data() {
    return {
      hover1: false,
      show: true,
      listItems: [
        { id: 1, text: '项目 1' },
        { id: 2, text: '项目 2' },
        { id: 3, text: '项目 3' }
      ],
      nextId: 4,
      progress: 0,
      flipped: false
    }
  },
  methods: {
    addItem() {
      this.listItems.push({
        id: this.nextId++,
        text: `项目 ${this.nextId - 1}`
      })
    },
    removeItem() {
      if (this.listItems.length > 0) {
        this.listItems.splice(Math.floor(Math.random() * this.listItems.length), 1)
      }
    },
    animateProgress() {
      this.progress = 0
      const interval = setInterval(() => {
        this.progress += 2
        if (this.progress >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            this.progress = 0
          }, 1000)
        }
      }, 30)
    }
  }
}
</script>

<style scoped>
.animation-demo {
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.page-title {
  text-align: center;
  color: white;
  font-size: 42px;
  margin-bottom: 40px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  animation: titleFloat 3s ease-in-out infinite;
}

@keyframes titleFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.demo-section {
  background: white;
  border-radius: 15px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.demo-section h2 {
  color: #667eea;
  margin-bottom: 20px;
  font-size: 24px;
}

.demo-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  align-items: center;
}

/* 1. CSS过渡动画 */
.transition-box, .scale-box, .rotate-box {
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  color: white;
  transition: all 0.3s ease;
}

.transition-box {
  background: linear-gradient(45deg, #f093fb 0%, #f5576c 100%);
}

.transition-box.hovered {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
}

.scale-box {
  background: linear-gradient(45deg, #fa709a 0%, #fee140 100%);
}

.scale-box:hover {
  transform: scale(1.2);
  box-shadow: 0 10px 25px rgba(0,0,0,0.3);
}

.rotate-box {
  background: linear-gradient(45deg, #30cfd0 0%, #330867 100%);
}

.rotate-box:hover {
  transform: rotate(360deg);
}

/* 2. CSS关键帧动画 */
.bounce-box, .pulse-box, .shake-box, .rotate-infinite-box {
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-weight: bold;
  color: white;
}

.bounce-box {
  background: linear-gradient(45deg, #a8edea 0%, #fed6e3 100%);
  animation: bounce 1s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

.pulse-box {
  background: linear-gradient(45deg, #ffecd2 0%, #fcb69f 100%);
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); box-shadow: 0 0 20px rgba(252, 182, 159, 0.8); }
}

.shake-box {
  background: linear-gradient(45deg, #ff9a9e 0%, #fecfef 100%);
  animation: shake 0.5s ease-in-out infinite;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.rotate-infinite-box {
  background: linear-gradient(45deg, #ffecd2 0%, #fcb69f 100%);
  animation: rotateInfinite 2s linear infinite;
}

@keyframes rotateInfinite {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 3. Vue过渡效果 */
.transition-element {
  width: 200px;
  padding: 20px;
  border-radius: 10px;
  color: white;
  font-weight: bold;
  text-align: center;
  margin-top: 15px;
}

.fade-element { background: linear-gradient(45deg, #667eea 0%, #764ba2 100%); }
.slide-element { background: linear-gradient(45deg, #f093fb 0%, #f5576c 100%); }
.zoom-element { background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%); }

/* 淡入淡出 */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}

/* 滑动 */
.slide-enter-active, .slide-leave-active {
  transition: all 0.5s;
}
.slide-enter, .slide-leave-to {
  transform: translateX(-100px);
  opacity: 0;
}

/* 缩放 */
.zoom-enter-active, .zoom-leave-active {
  transition: all 0.5s;
}
.zoom-enter, .zoom-leave-to {
  transform: scale(0);
  opacity: 0;
}

/* 4. 加载动画 */
.spinner {
  width: 60px;
  height: 60px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.dots-loader {
  display: flex;
  gap: 10px;
}

.dots-loader span {
  width: 15px;
  height: 15px;
  background: #667eea;
  border-radius: 50%;
  animation: dotsBounce 1.4s infinite ease-in-out both;
}

.dots-loader span:nth-child(1) { animation-delay: -0.32s; }
.dots-loader span:nth-child(2) { animation-delay: -0.16s; }

@keyframes dotsBounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

.circle-loader {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 5px solid transparent;
  border-top-color: #f093fb;
  border-bottom-color: #f5576c;
  animation: spin 1s linear infinite;
}

/* 5. 列表动画 */
.list-container {
  width: 100%;
  margin-top: 20px;
}

.list-item {
  padding: 15px;
  margin: 10px 0;
  background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
  font-weight: bold;
  transition: all 0.5s;
}

.list-enter-active, .list-leave-active {
  transition: all 0.5s;
}

.list-enter, .list-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

.list-move {
  transition: transform 0.5s;
}

/* 6. 进度条动画 */
.progress-bar {
  width: 100%;
  max-width: 500px;
  height: 30px;
  background: #e0e0e0;
  border-radius: 15px;
  overflow: hidden;
  margin-bottom: 15px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
  border-radius: 15px;
}

/* 7. 3D翻转效果 */
.flip-card {
  width: 200px;
  height: 200px;
  perspective: 1000px;
  cursor: pointer;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.flip-card.flipped .flip-card-inner {
  transform: rotateY(180deg);
}

.flip-card-front, .flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 15px;
  font-weight: bold;
  color: white;
  font-size: 18px;
}

.flip-card-front {
  background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
}

.flip-card-back {
  background: linear-gradient(45deg, #f093fb 0%, #f5576c 100%);
  transform: rotateY(180deg);
}

/* 8. 渐变背景动画 */
.gradient-bg {
  width: 300px;
  height: 150px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 18px;
  background: linear-gradient(45deg, #667eea, #764ba2, #f093fb, #f5576c);
  background-size: 400% 400%;
  animation: gradientShift 5s ease infinite;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .animation-demo {
    padding: 20px;
  }
  
  .page-title {
    font-size: 28px;
  }
  
  .demo-section {
    padding: 20px;
  }
}
</style>
