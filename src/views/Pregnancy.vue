<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <!-- Page Header -->
    <div class="text-center mb-8">
      <div class="text-5xl mb-3">🤰</div>
      <h1 class="text-3xl md:text-4xl font-bold mb-2" style="color: #C3A8E6;">孕中陪伴</h1>
      <p class="text-base" style="color: #aaa;">每一天都是宝贝成长的奇迹 ✨</p>
    </div>

    <!-- Stage Tabs (早/中/晚期) -->
    <div class="flex gap-3 mb-6 justify-center">
      <button
        v-for="stage in stages"
        :key="stage.id"
        @click="activeStage = stage.id"
        class="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer border-0"
        :style="activeStage === stage.id
          ? 'background: linear-gradient(135deg, #C3A8E6, #d4bcf0); color: white; box-shadow: 0 4px 15px rgba(195,168,230,0.35);'
          : 'background: #F5F0FF; color: #C3A8E6;'"
      >
        {{ stage.emoji }} {{ stage.label }}
      </button>
    </div>

    <!-- Content Tabs -->
    <div class="flex flex-wrap gap-2 mb-6 justify-center">
      <button
        v-for="tab in contentTabs"
        :key="tab.id"
        @click="activeContent = tab.id"
        class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border-0"
        :style="activeContent === tab.id
          ? 'background: linear-gradient(135deg, #FF6B9D, #ff8fb8); color: white; box-shadow: 0 4px 15px rgba(255,107,157,0.35);'
          : 'background: #FFF0F7; color: #FF6B9D;'"
      >
        {{ tab.emoji }} {{ tab.label }}
      </button>
    </div>

    <!-- Stage Info Banner -->
    <div class="rounded-[20px] p-4 mb-6 text-center"
      :style="{ background: currentStage.bg, border: `2px solid ${currentStage.border}` }">
      <span class="text-2xl mr-2">{{ currentStage.emoji }}</span>
      <span class="font-bold" :style="{ color: currentStage.color }">{{ currentStage.label }}</span>
      <span class="text-sm ml-2" style="color: #888;">{{ currentStage.weeks }}</span>
    </div>

    <!-- Content Display -->
    <div>
      <!-- 产检时间表 -->
      <div v-if="activeContent === 'checkup'">
        <div class="knowledge-card mb-4" v-for="item in checkupItems" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #C3A8E6;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">📅</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 营养饮食 -->
      <div v-if="activeContent === 'nutrition'">
        <div class="knowledge-card mb-4" v-for="item in nutritionItems" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #C3A8E6;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">🥗</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 常见症状 -->
      <div v-if="activeContent === 'symptoms'">
        <div class="knowledge-card mb-4" v-for="item in commonSymptoms" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #C3A8E6;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">⚠️</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 运动建议 -->
      <div v-if="activeContent === 'exercise'">
        <div class="knowledge-card mb-4" v-for="item in exerciseAdvice" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #C3A8E6;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">🏃</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 孕期禁忌 -->
      <div v-if="activeContent === 'taboos'">
        <div class="knowledge-card mb-4" v-for="item in pregnancyTaboos" :key="item.id">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #C3A8E6;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">🚫</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  checkupSchedule,
  nutritionByTrimester,
  commonSymptoms,
  exerciseAdvice,
  pregnancyTaboos,
} from '../data/pregnancy'

const activeStage = ref('first')
const activeContent = ref('checkup')

const stages = [
  { id: 'first', emoji: '🌱', label: '孕早期', weeks: '（1-12 周）', bg: '#FFF0F7', border: '#FFD6E7', color: '#FF6B9D' },
  { id: 'second', emoji: '🌻', label: '孕中期', weeks: '（13-27 周）', bg: '#F5F0FF', border: '#DDD0F5', color: '#C3A8E6' },
  { id: 'third', emoji: '🌷', label: '孕晚期', weeks: '（28-40 周）', bg: '#F0FFF8', border: '#C5EDD9', color: '#5DAA7C' },
]

const contentTabs = [
  { id: 'checkup', emoji: '📅', label: '产检时间表' },
  { id: 'nutrition', emoji: '🥗', label: '营养饮食' },
  { id: 'symptoms', emoji: '⚠️', label: '常见症状' },
  { id: 'exercise', emoji: '🏃', label: '运动建议' },
  { id: 'taboos', emoji: '🚫', label: '孕期禁忌' },
]

const currentStage = computed(() => stages.find(s => s.id === activeStage.value) ?? stages[0])

const stageIndex = computed(() => {
  const map: Record<string, number> = { first: 0, second: 1, third: 2 }
  return map[activeStage.value] ?? 0
})

const checkupItems = computed(() => [checkupSchedule[stageIndex.value]])
const nutritionItems = computed(() => [nutritionByTrimester[stageIndex.value]])
</script>

<style scoped>
.no-underline { text-decoration: none; }
</style>
