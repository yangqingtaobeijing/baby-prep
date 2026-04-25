<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <!-- Page Header -->
    <div class="text-center mb-8">
      <div class="text-5xl mb-3">🎬</div>
      <h1 class="text-3xl md:text-4xl font-bold mb-2" style="color: #FF6B9D;">视频推荐</h1>
      <p class="text-base" style="color: #aaa;">精选备孕孕期科普视频，让知识更有趣 🍿</p>
    </div>

    <!-- Category Filter -->
    <div class="flex flex-wrap gap-2 mb-8 justify-center">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="activeCategory = cat"
        class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border-0"
        :style="activeCategory === cat
          ? 'background: linear-gradient(135deg, #FF6B9D, #ff8fb8); color: white; box-shadow: 0 4px 15px rgba(255,107,157,0.35);'
          : 'background: #FFF0F7; color: #FF6B9D;'"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Video Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="video in filteredVideos"
        :key="video.id"
        class="card-hover rounded-[20px] overflow-hidden"
        style="background: white; border: 2px solid #FFD6E7; box-shadow: 0 4px 20px rgba(255,107,157,0.1);"
      >
        <!-- Thumbnail -->
        <div class="relative overflow-hidden" style="aspect-ratio: 16/9; background: #f5f0ff;">
          <img
            v-if="video.platform === 'YouTube'"
            :src="`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`"
            :alt="video.title"
            class="w-full h-full object-cover"
            @error="handleImgError($event)"
          />
          <div
            v-else
            class="w-full h-full flex items-center justify-center text-5xl"
            style="background: linear-gradient(135deg, #FFF0F7, #F5F0FF);"
          >
            📺
          </div>
          <!-- Platform Badge -->
          <div class="absolute top-2 right-2">
            <span
              class="px-2 py-1 rounded-lg text-xs font-bold text-white"
              :style="video.platform === 'YouTube' ? 'background: #FF0000;' : 'background: #00A1D6;'"
            >
              {{ video.platform === 'YouTube' ? '▶ YouTube' : '📺 B站' }}
            </span>
          </div>
          <!-- Play overlay on hover (visual only) -->
          <div class="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200"
            style="background: rgba(255,107,157,0.3);">
            <div class="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
              style="background: rgba(255,255,255,0.9);">▶</div>
          </div>
        </div>

        <!-- Info -->
        <div class="p-4">
          <div class="flex items-start justify-between gap-2 mb-2">
            <span class="text-xs px-2 py-0.5 rounded-full font-medium shrink-0" style="background: #FFF0F7; color: #FF6B9D;">
              {{ video.category }}
            </span>
          </div>
          <h3 class="text-sm font-bold mb-2 leading-snug" style="color: #444;">{{ video.title }}</h3>
          <p class="text-xs leading-relaxed mb-3" style="color: #999;">{{ video.description }}</p>
          <a
            :href="video.url"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-pink inline-block no-underline text-xs py-2 px-4 w-full text-center"
          >
            {{ video.platform === 'YouTube' ? '▶ 去 YouTube 观看' : '▶ 去 B站 观看' }}
          </a>
        </div>
      </div>
    </div>

    <!-- Disclaimer -->
    <div class="mt-8 rounded-[16px] p-4 text-center" style="background: #FFF9FB; border: 1px solid #FFD6E7;">
      <p class="text-xs" style="color: #aaa;">
        🎬 视频来源为 YouTube 和 B 站，点击将跳转至对应平台。视频内容仅供参考，请结合专业医生建议。
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { videos } from '../data/videos'

const activeCategory = ref('全部')

const categories = computed(() => {
  const cats = ['全部', ...new Set(videos.map(v => v.category))]
  return cats
})

const filteredVideos = computed(() => {
  if (activeCategory.value === '全部') return videos
  return videos.filter(v => v.category === activeCategory.value)
})

function handleImgError(e: Event) {
  const img = e.target as HTMLImageElement
  img.style.display = 'none'
  const parent = img.parentElement
  if (parent) {
    const fallback = document.createElement('div')
    fallback.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:3rem;background:linear-gradient(135deg,#FFF0F7,#F5F0FF);'
    fallback.textContent = '🎬'
    parent.appendChild(fallback)
  }
}
</script>

<style scoped>
.no-underline { text-decoration: none; }
</style>
