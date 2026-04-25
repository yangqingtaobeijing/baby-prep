<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <!-- Page Header -->
    <div class="text-center mb-8">
      <div class="text-5xl mb-3">💕</div>
      <h1 class="text-3xl md:text-4xl font-bold mb-2" style="color: #FF6B9D;">孕前准备</h1>
      <p class="text-base" style="color: #aaa;">做好准备，迎接新生命的到来 🌱</p>
    </div>

    <!-- Tabs -->
    <div class="flex flex-wrap gap-2 mb-6 justify-center">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="activeTab = tab.id"
        class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border-0"
        :class="activeTab === tab.id ? 'tab-active' : ''"
        :style="activeTab !== tab.id ? 'background: #FFF0F7; color: #FF6B9D;' : ''"
      >
        {{ tab.emoji }} {{ tab.label }}
      </button>
    </div>

    <!-- Tab Content -->
    <div>
      <!-- 孕前检查清单 -->
      <div v-if="activeTab === 'check'">
        <div v-for="item in preconceptionChecklist" :key="item.id" class="knowledge-card mb-4">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #FF6B9D;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0" style="color: #FF6B9D;">✓</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 营养补充 -->
      <div v-if="activeTab === 'nutrition'">
        <div v-for="item in nutritionGuide" :key="item.id" class="knowledge-card mb-4">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #FF6B9D;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0" style="color: #A8E6CF;">💊</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 孕前禁忌 -->
      <div v-if="activeTab === 'taboos'">
        <div v-for="item in preconceptionTaboos" :key="item.id" class="knowledge-card mb-4">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #FF6B9D;">{{ item.title }}</h3>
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

      <!-- 男方准备 -->
      <div v-if="activeTab === 'male'">
        <div v-for="item in malePrep" :key="item.id" class="knowledge-card mb-4">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #FF6B9D;">{{ item.title }}</h3>
            <span class="source-badge ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0" style="color: #C3A8E6;">♦</span>
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- 心理准备 -->
      <div v-if="activeTab === 'psychology'">
        <div v-for="item in psychologicalPrep" :key="item.id" class="knowledge-card mb-4">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-lg font-bold" style="color: #FF6B9D;">{{ item.title }}</h3>
            <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" class="source-badge no-underline ml-2 shrink-0">
              {{ item.source }}
            </a>
            <span v-else class="source-badge ml-2 shrink-0">{{ item.source }}</span>
          </div>
          <ul class="space-y-2">
            <li v-for="(point, i) in item.content" :key="i" class="flex items-start gap-2 text-sm" style="color: #666;">
              <span class="mt-0.5 shrink-0">💆</span>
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
  preconceptionChecklist,
  nutritionGuide,
  preconceptionTaboos,
  malePrep,
  psychologicalPrep,
} from '../data/preconception'

const activeTab = ref('check')

const tabs = [
  { id: 'check', emoji: '🏥', label: '孕前检查清单' },
  { id: 'nutrition', emoji: '💊', label: '营养补充指南' },
  { id: 'taboos', emoji: '🚫', label: '孕前禁忌' },
  { id: 'male', emoji: '👫', label: '男方准备' },
  { id: 'psychology', emoji: '💆', label: '心理准备' },
]
</script>

<style scoped>
.no-underline { text-decoration: none; }
</style>
