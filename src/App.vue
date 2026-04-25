<template>
  <div class="min-h-screen" style="background-color: #FFF9FB;">
    <!-- Top Navigation -->
    <nav class="fixed top-0 left-0 right-0 z-50 shadow-md" style="background: linear-gradient(135deg, #FF6B9D 0%, #ff8fb8 50%, #C3A8E6 100%);">
      <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 no-underline">
          <span class="text-2xl">🌸</span>
          <span class="text-white font-bold text-xl tracking-wide">宝贝来啦</span>
        </RouterLink>

        <!-- Nav Links Desktop -->
        <div class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="nav-link text-white/90 hover:text-white hover:bg-white/20 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 no-underline"
            active-class="bg-white/25 text-white"
          >
            {{ link.emoji }} {{ link.label }}
          </RouterLink>
        </div>

        <!-- Mobile Menu Button -->
        <button
          class="md:hidden text-white text-2xl"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          {{ mobileMenuOpen ? '✕' : '☰' }}
        </button>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden bg-white/10 backdrop-blur-sm border-t border-white/20">
        <div class="px-4 py-3 flex flex-col gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="text-white/90 hover:text-white hover:bg-white/20 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 no-underline block"
            active-class="bg-white/25 text-white"
            @click="mobileMenuOpen = false"
          >
            {{ link.emoji }} {{ link.label }}
          </RouterLink>
        </div>
      </div>
    </nav>

    <!-- Page Content -->
    <div class="pt-16">
      <RouterView />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

const mobileMenuOpen = ref(false)

const navLinks = [
  { path: '/', label: '首页', emoji: '🏠' },
  { path: '/preconception', label: '孕前准备', emoji: '💕' },
  { path: '/pregnancy', label: '孕中陪伴', emoji: '🤰' },
  { path: '/postpartum', label: '孕后恢复', emoji: '🌷' },
  { path: '/tools', label: '实用工具', emoji: '🔧' },
  { path: '/videos', label: '视频推荐', emoji: '🎬' },
]
</script>

<style scoped>
.no-underline {
  text-decoration: none;
}
</style>
