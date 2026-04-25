<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <!-- Page Header -->
    <div class="text-center mb-8">
      <div class="text-5xl mb-3">🌷</div>
      <h1 class="text-3xl md:text-4xl font-bold mb-2" style="color: #5DAA7C;">孕后恢复</h1>
      <p class="text-base" style="color: #aaa;">迎接新生命，也好好爱自己 💚</p>
    </div>

    <!-- Tabs -->
    <div class="flex flex-wrap gap-2 mb-6 justify-center">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="activeTab = tab.id"
        class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border-0"
        :style="activeTab === tab.id
          ? 'background: linear-gradient(135deg, #5DAA7C, #7ac99a); color: white; box-shadow: 0 4px 15px rgba(93,170,124,0.35);'
          : 'background: #F0FFF8; color: #5DAA7C;'"
      >
        {{ tab.emoji }} {{ tab.label }}
      </button>
    </div>

    <!-- Content -->
    <div>
      <!-- 母乳喂养 -->
      <div v-if="activeTab === 'breastfeeding'">
        <div class="knowledge-card mb-4" v-for="item in breastfeeding" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #5DAA7C;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge green no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge green ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">🤱</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 新生儿护理 -->
      <div v-if="activeTab === 'newborn'">
        <div class="knowledge-card mb-4" v-for="item in newbornCare" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #5DAA7C;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge green no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge green ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">👶</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 产后恢复 -->
      <div v-if="activeTab === 'recovery'">
        <div class="knowledge-card mb-4" v-for="item in bodyRecovery" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #5DAA7C;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge green no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge green ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">💪</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 心理健康 -->
      <div v-if="activeTab === 'mental'">
        <!-- Warning banner -->
        <div class="rounded-[16px] p-4 mb-4 flex items-start gap-3" style="background: #FFF3CD; border: 1px solid #FFCC80;">
          <span class="text-xl shrink-0">⚠️</span>
          <div>
            <p class="font-bold text-sm mb-1" style="color: #E65100;">如有情绪危机，请立即拨打：</p>
            <p class="text-sm" style="color: #BF360C;">心理援助热线：<strong>400-161-9995</strong> | 北京：<strong>010-82951332</strong></p>
          </div>
        </div>
        <div class="knowledge-card mb-4" v-for="item in mentalHealth" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #5DAA7C;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge green no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge green ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">💙</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 产后避孕 -->
      <div v-if="activeTab === 'contraception'">
        <div class="knowledge-card mb-4" v-for="item in postpartumContraception" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #5DAA7C;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge green no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge green ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">🛡️</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  breastfeeding,
  newbornCare,
  bodyRecovery,
  mentalHealth,
  postpartumContraception,
} from '../data/postpartum'

const activeTab = ref('breastfeeding')

const tabs = [
  { id: 'breastfeeding', emoji: '🤱', label: '母乳喂养' },
  { id: 'newborn', emoji: '👶', label: '新生儿护理' },
  { id: 'recovery', emoji: '💪', label: '身体恢复' },
  { id: 'mental', emoji: '💙', label: '心理健康' },
  { id: 'contraception', emoji: '🛡️', label: '产后避孕' },
]
</script>

<style scoped>
.no-underline { text-decoration: none; }
.source-badge.green {
  background: #F0FFF8;
  color: #5DAA7C;
  border-color: #C5EDD9;
}
</style>
