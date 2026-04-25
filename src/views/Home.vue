<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden py-16 px-4" style="background: linear-gradient(160deg, #FFF0F7 0%, #F5F0FF 50%, #F0FFF8 100%);">
      <!-- Decorative circles -->
      <div class="absolute top-10 left-10 w-32 h-32 rounded-full opacity-30" style="background: #FF6B9D;"></div>
      <div class="absolute bottom-10 right-10 w-24 h-24 rounded-full opacity-20" style="background: #C3A8E6;"></div>
      <div class="absolute top-1/2 left-1/4 w-16 h-16 rounded-full opacity-20" style="background: #A8E6CF;"></div>

      <div class="max-w-4xl mx-auto text-center relative z-10">
        <!-- Big Emoji Illustration -->
        <div class="text-7xl mb-6 float-anim select-none">
          🌸🤰✨
        </div>

        <h1 class="text-4xl md:text-5xl font-bold mb-4 leading-tight" style="color: #FF6B9D;">
          宝贝来啦 👶
        </h1>
        <p class="text-xl md:text-2xl font-medium mb-3" style="color: #C3A8E6;">
          科学备孕 · 温柔陪伴 · 快乐迎宝
        </p>
        <p class="text-base md:text-lg max-w-2xl mx-auto mb-8" style="color: #888;">
          基于 WHO、ACOG、中国妇幼保健协会等权威来源，为准爸妈提供专业、贴心的备孕全程知识指南 💕
        </p>

        <div class="flex flex-wrap gap-3 justify-center mb-8">
          <span class="px-4 py-2 rounded-full text-sm font-medium text-white" style="background: #FF6B9D;">✨ 权威来源</span>
          <span class="px-4 py-2 rounded-full text-sm font-medium text-white" style="background: #A8E6CF; color: #2d7a5f;">🌱 科学指导</span>
          <span class="px-4 py-2 rounded-full text-sm font-medium" style="background: #C3A8E6; color: white;">💡 实用工具</span>
          <span class="px-4 py-2 rounded-full text-sm font-medium" style="background: #FFE4A8; color: #b07d1a;">🎬 视频推荐</span>
        </div>

        <RouterLink to="/preconception" class="btn-pink inline-block no-underline text-white font-bold text-lg px-8 py-3">
          🚀 开始备孕之旅
        </RouterLink>
      </div>
    </section>

    <!-- 4 Entry Cards -->
    <section class="max-w-5xl mx-auto px-4 py-12">
      <h2 class="text-2xl md:text-3xl font-bold text-center mb-8" style="color: #FF6B9D;">
        🌈 选择你的阶段
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <RouterLink
          v-for="card in entryCards"
          :key="card.path"
          :to="card.path"
          class="no-underline card-hover block rounded-[20px] p-6 text-center"
          :style="{ background: card.bg, border: `2px solid ${card.border}` }"
        >
          <div class="text-5xl mb-4">{{ card.emoji }}</div>
          <h3 class="text-xl font-bold mb-2" :style="{ color: card.color }">{{ card.title }}</h3>
          <p class="text-sm leading-relaxed" style="color: #888;">{{ card.desc }}</p>
          <div class="mt-4 inline-block px-4 py-1 rounded-full text-xs font-medium text-white" :style="{ background: card.color }">
            了解更多 →
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- Quick Stats -->
    <section class="py-10 px-4" style="background: linear-gradient(135deg, #FFF0F7, #F5F0FF);">
      <div class="max-w-4xl mx-auto">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div v-for="stat in stats" :key="stat.label" class="knowledge-card card-hover">
            <div class="text-3xl mb-2">{{ stat.emoji }}</div>
            <div class="text-xl font-bold" style="color: #FF6B9D;">{{ stat.value }}</div>
            <div class="text-xs mt-1" style="color: #aaa;">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Tools Preview -->
    <section class="max-w-5xl mx-auto px-4 py-12">
      <h2 class="text-2xl md:text-3xl font-bold text-center mb-3" style="color: #FF6B9D;">
        🔧 实用计算工具
      </h2>
      <p class="text-center text-sm mb-8" style="color: #aaa;">帮你精准掌握最佳受孕时机</p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="knowledge-card card-hover text-center">
          <div class="text-5xl mb-3">📅</div>
          <h3 class="text-lg font-bold mb-2" style="color: #FF6B9D;">排卵期计算器</h3>
          <p class="text-sm mb-4" style="color: #888;">根据月经周期精准预测排卵日和易孕窗口期，日历高亮标注</p>
          <RouterLink to="/tools" class="btn-pink inline-block no-underline text-white text-sm">立即计算 ✨</RouterLink>
        </div>
        <div class="knowledge-card card-hover text-center">
          <div class="text-5xl mb-3">🗓️</div>
          <h3 class="text-lg font-bold mb-2" style="color: #C3A8E6;">孕周计算器</h3>
          <p class="text-sm mb-4" style="color: #888;">输入末次月经日期，计算孕周、预产期和重要里程碑</p>
          <RouterLink to="/tools" class="inline-block no-underline text-white text-sm px-6 py-2 rounded-full font-medium" style="background: linear-gradient(135deg, #C3A8E6, #d4bcf0);">立即计算 ✨</RouterLink>
        </div>
      </div>
    </section>

    <!-- Source Notice -->
    <footer class="py-8 px-4 text-center" style="background: white; border-top: 2px solid #FFD6E7;">
      <div class="max-w-3xl mx-auto">
        <p class="text-sm font-medium mb-3" style="color: #FF6B9D;">📚 知识来源说明</p>
        <p class="text-xs leading-relaxed mb-4" style="color: #aaa;">
          本站内容参考以下权威机构指南，仅供参考，不构成医疗建议。如有疑问，请咨询专业医生。
        </p>
        <div class="flex flex-wrap gap-2 justify-center">
          <a v-for="source in sources" :key="source.name" :href="source.url" target="_blank"
            class="source-badge no-underline hover:opacity-80 transition-opacity">
            {{ source.name }}
          </a>
        </div>
        <p class="text-xs mt-4" style="color: #ccc;">🌸 宝贝来啦 · 用爱守护每一个生命的起点</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

const entryCards = [
  {
    path: '/preconception',
    emoji: '💕',
    title: '孕前准备',
    desc: '孕前检查清单、营养补充指南、男女双方准备事项，备孕从这里开始',
    bg: '#FFF0F7',
    border: '#FFD6E7',
    color: '#FF6B9D',
  },
  {
    path: '/pregnancy',
    emoji: '🤰',
    title: '孕中陪伴',
    desc: '早中晚三阶段产检时间表、营养饮食、常见症状处理、运动建议',
    bg: '#F5F0FF',
    border: '#DDD0F5',
    color: '#C3A8E6',
  },
  {
    path: '/postpartum',
    emoji: '🌷',
    title: '孕后恢复',
    desc: '母乳喂养、新生儿护理、产后身体恢复、心理健康，四月花开',
    bg: '#F0FFF8',
    border: '#C5EDD9',
    color: '#5DAA7C',
  },
  {
    path: '/tools',
    emoji: '🛠️',
    title: '实用工具',
    desc: '排卵期计算器 + 孕周计算器，精准掌握最佳受孕时机',
    bg: '#FFFBF0',
    border: '#FFE9BA',
    color: '#D4A017',
  },
]

const stats = [
  { emoji: '📋', value: '50+', label: '知识条目' },
  { emoji: '🏥', value: '6大', label: '权威来源' },
  { emoji: '🔧', value: '2个', label: '实用工具' },
  { emoji: '🎬', value: '10个', label: '精选视频' },
]

const sources = [
  { name: 'WHO 世界卫生组织', url: 'https://www.who.int/' },
  { name: 'ACOG 美国妇产科学会', url: 'https://www.acog.org/' },
  { name: 'Mayo Clinic', url: 'https://www.mayoclinic.org/' },
  { name: 'AAP 美国儿科学会', url: 'https://www.healthychildren.org/' },
  { name: '中国妇幼保健协会', url: 'https://www.nwccw.gov.cn/' },
  { name: 'What to Expect', url: 'https://www.whattoexpect.com/' },
]
</script>

<style scoped>
.no-underline {
  text-decoration: none;
}
</style>
