<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <!-- Page Header -->
    <div class="text-center mb-8">
      <div class="text-5xl mb-3">🔧</div>
      <h1 class="text-3xl md:text-4xl font-bold mb-2" style="color: #D4A017;">实用工具</h1>
      <p class="text-base" style="color: #aaa;">精准掌握最佳受孕时机 ⏰</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- ===== 排卵期计算器 ===== -->
      <div class="knowledge-card">
        <h2 class="text-xl font-bold mb-4 flex items-center gap-2" style="color: #FF6B9D;">
          <span class="text-2xl">📅</span> 排卵期计算器
        </h2>

        <div class="space-y-4 mb-6">
          <div>
            <label class="block text-sm font-medium mb-1" style="color: #888;">末次月经开始日期</label>
            <input
              v-model="ovulationLMP"
              type="date"
              class="w-full rounded-xl px-3 py-2 text-sm border-2 outline-none transition-all"
              style="border-color: #FFD6E7; background: #FFF9FB;"
              @focus="($event.target as HTMLInputElement).style.borderColor = '#FF6B9D'"
              @blur="($event.target as HTMLInputElement).style.borderColor = '#FFD6E7'"
            />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1" style="color: #888;">月经周期天数</label>
            <div class="flex items-center gap-3">
              <input
                v-model.number="cycleLength"
                type="range"
                min="21"
                max="45"
                class="flex-1 accent-pink-400"
              />
              <span class="text-lg font-bold w-16 text-center rounded-xl py-1" style="background: #FFF0F7; color: #FF6B9D;">{{ cycleLength }}天</span>
            </div>
            <div class="flex justify-between text-xs mt-1" style="color: #ccc;">
              <span>21天</span><span>45天</span>
            </div>
          </div>
          <button @click="calcOvulation" class="btn-pink w-full text-base font-bold">
            ✨ 计算排卵期
          </button>
        </div>

        <!-- Result -->
        <div v-if="ovulationResult" class="rounded-[16px] p-4 mb-4" style="background: #FFF0F7; border: 2px solid #FFD6E7;">
          <p class="font-bold mb-2" style="color: #FF6B9D;">🎯 计算结果</p>
          <div class="space-y-1 text-sm" style="color: #666;">
            <p>🥚 <strong>预测排卵日：</strong>{{ ovulationResult.ovulationDay }}</p>
            <p>💕 <strong>易孕窗口期：</strong>{{ ovulationResult.windowStart }} 至 {{ ovulationResult.windowEnd }}</p>
            <p class="text-xs mt-2" style="color: #aaa;">※ 排卵日为月经第 {{ cycleLength - 14 }} 天，前5天到后1天为易孕期</p>
          </div>
        </div>

        <!-- Calendar -->
        <div v-if="ovulationResult && calendarDays.length > 0">
          <p class="text-sm font-medium mb-2" style="color: #888;">📆 本月日历标注</p>
          <div class="rounded-[16px] p-3" style="background: #FFF9FB; border: 1px solid #FFD6E7;">
            <div class="grid grid-cols-7 gap-1 text-center text-xs font-medium mb-1" style="color: #ccc;">
              <span v-for="d in ['日','一','二','三','四','五','六']" :key="d">{{ d }}</span>
            </div>
            <div class="grid grid-cols-7 gap-1">
              <!-- Empty cells for first week offset -->
              <div v-for="n in calendarOffset" :key="'e' + n"></div>
              <!-- Day cells -->
              <div
                v-for="day in calendarDays"
                :key="day.date"
                class="aspect-square flex items-center justify-center rounded-full text-xs font-medium transition-all cursor-default"
                :style="getDayStyle(day)"
              >
                {{ day.dayNum }}
              </div>
            </div>
            <!-- Legend -->
            <div class="flex flex-wrap gap-3 mt-3 text-xs justify-center" style="color: #888;">
              <span class="flex items-center gap-1">
                <span class="w-4 h-4 rounded-full inline-block" style="background: #FF6B9D;"></span> 排卵日
              </span>
              <span class="flex items-center gap-1">
                <span class="w-4 h-4 rounded-full inline-block" style="background: #FFB3D0;"></span> 易孕期
              </span>
              <span class="flex items-center gap-1">
                <span class="w-4 h-4 rounded-full inline-block" style="background: #A8E6CF;"></span> 月经期
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- ===== 孕周计算器 ===== -->
      <div class="knowledge-card">
        <h2 class="text-xl font-bold mb-4 flex items-center gap-2" style="color: #C3A8E6;">
          <span class="text-2xl">🗓️</span> 孕周计算器
        </h2>

        <div class="space-y-4 mb-6">
          <div>
            <label class="block text-sm font-medium mb-1" style="color: #888;">末次月经开始日期 (LMP)</label>
            <input
              v-model="pregnancyLMP"
              type="date"
              class="w-full rounded-xl px-3 py-2 text-sm border-2 outline-none transition-all"
              style="border-color: #DDD0F5; background: #FFF9FB;"
              @focus="($event.target as HTMLInputElement).style.borderColor = '#C3A8E6'"
              @blur="($event.target as HTMLInputElement).style.borderColor = '#DDD0F5'"
            />
          </div>
          <button @click="calcPregnancy" class="w-full rounded-full py-2 text-base font-bold text-white transition-all" style="background: linear-gradient(135deg, #C3A8E6, #d4bcf0); box-shadow: 0 4px 15px rgba(195,168,230,0.35);">
            ✨ 计算孕周
          </button>
        </div>

        <!-- Result -->
        <div v-if="pregnancyResult" class="space-y-3">
          <!-- Current week -->
          <div class="rounded-[16px] p-4" style="background: #F5F0FF; border: 2px solid #DDD0F5;">
            <p class="font-bold mb-2" style="color: #C3A8E6;">👶 当前孕期</p>
            <p class="text-2xl font-bold" style="color: #C3A8E6;">
              孕 {{ pregnancyResult.weeks }} 周 {{ pregnancyResult.days }} 天
            </p>
            <p class="text-sm mt-1" style="color: #888;">
              🎂 预产期：<strong>{{ pregnancyResult.dueDate }}</strong>
            </p>
          </div>

          <!-- Milestones -->
          <div class="rounded-[16px] p-4" style="background: #FFF9FB; border: 1px solid #DDD0F5;">
            <p class="font-bold text-sm mb-3" style="color: #C3A8E6;">🎯 重要里程碑</p>
            <div class="space-y-2">
              <div
                v-for="m in pregnancyResult.milestones"
                :key="m.label"
                class="flex items-start gap-3 text-sm p-2 rounded-xl"
                :style="m.passed
                  ? 'background: #F0FFF8; border: 1px solid #C5EDD9;'
                  : m.current
                    ? 'background: #FFF0F7; border: 1px solid #FFD6E7;'
                    : 'background: white; border: 1px solid #f0f0f0;'"
              >
                <span class="shrink-0 mt-0.5">{{ m.passed ? '✅' : m.current ? '⭐' : '🔵' }}</span>
                <div class="flex-1">
                  <span class="font-medium" :style="m.current ? 'color: #FF6B9D;' : 'color: #666;'">
                    {{ m.label }}
                  </span>
                  <span class="ml-2 text-xs" style="color: #aaa;">{{ m.dateStr }}</span>
                </div>
                <span class="text-xs font-medium shrink-0" style="color: #aaa;">{{ m.weekLabel }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Disclaimer -->
    <div class="mt-8 rounded-[16px] p-4 text-center" style="background: #FFFBF0; border: 1px solid #FFE9BA;">
      <p class="text-xs" style="color: #888;">
        💡 以上计算结果仅供参考，实际排卵日因个体差异而不同。确认怀孕请使用早孕试纸，并咨询医生进行超声确认。
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// ---- 排卵期计算器 ----
const ovulationLMP = ref('')
const cycleLength = ref(28)

interface OvulationResult {
  ovulationDay: string
  windowStart: string
  windowEnd: string
  ovulationDate: Date
  windowStartDate: Date
  windowEndDate: Date
  lmpDate: Date
}

const ovulationResult = ref<OvulationResult | null>(null)

interface CalendarDay {
  date: string
  dayNum: number
  isOvulation: boolean
  isWindow: boolean
  isMenstrual: boolean
}

const calendarDays = ref<CalendarDay[]>([])
const calendarOffset = ref(0)

function formatDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function formatDateCN(d: Date): string {
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

function calcOvulation() {
  if (!ovulationLMP.value) return
  const lmp = new Date(ovulationLMP.value + 'T00:00:00')

  const ovulationOffset = cycleLength.value - 14
  const ovulationDate = new Date(lmp)
  ovulationDate.setDate(lmp.getDate() + ovulationOffset)

  const windowStart = new Date(ovulationDate)
  windowStart.setDate(ovulationDate.getDate() - 5)

  const windowEnd = new Date(ovulationDate)
  windowEnd.setDate(ovulationDate.getDate() + 1)

  ovulationResult.value = {
    ovulationDay: formatDateCN(ovulationDate),
    windowStart: formatDateCN(windowStart),
    windowEnd: formatDateCN(windowEnd),
    ovulationDate,
    windowStartDate: windowStart,
    windowEndDate: windowEnd,
    lmpDate: lmp,
  }

  buildCalendar(lmp, ovulationDate, windowStart, windowEnd)
}

function buildCalendar(lmp: Date, ovulationDate: Date, windowStart: Date, windowEnd: Date) {
  const year = lmp.getFullYear()
  const month = lmp.getMonth()

  const firstDay = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  calendarOffset.value = firstDay.getDay()

  const menstrualEnd = new Date(lmp)
  menstrualEnd.setDate(lmp.getDate() + 4)

  const days: CalendarDay[] = []
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d)
    const dateStr = formatDate(date)
    const ovStr = formatDate(ovulationDate)
    const wsStr = formatDate(windowStart)
    const weStr = formatDate(windowEnd)
    const lmpStr = formatDate(lmp)
    const meStr = formatDate(menstrualEnd)

    days.push({
      date: dateStr,
      dayNum: d,
      isOvulation: dateStr === ovStr,
      isWindow: dateStr >= wsStr && dateStr <= weStr && dateStr !== ovStr,
      isMenstrual: dateStr >= lmpStr && dateStr <= meStr,
    })
  }
  calendarDays.value = days
}

function getDayStyle(day: CalendarDay): string {
  if (day.isOvulation) return 'background: #FF6B9D; color: white; font-weight: bold;'
  if (day.isWindow) return 'background: #FFB3D0; color: #FF6B9D; font-weight: 600;'
  if (day.isMenstrual) return 'background: #A8E6CF; color: #2d7a5f;'
  return 'color: #888;'
}

// ---- 孕周计算器 ----
const pregnancyLMP = ref('')

interface Milestone {
  label: string
  week: number
  weekLabel: string
  date: Date
  dateStr: string
  passed: boolean
  current: boolean
}

interface PregnancyResult {
  weeks: number
  days: number
  dueDate: string
  milestones: Milestone[]
}

const pregnancyResult = ref<PregnancyResult | null>(null)

const milestoneDefinitions = [
  { label: '🫀 首次可见胎心', week: 6 },
  { label: '🔬 NT 检查窗口', week: 12 },
  { label: '🌸 进入孕中期', week: 13 },
  { label: '🦋 初次胎动感知', week: 18 },
  { label: '🔍 大排畸超声', week: 20 },
  { label: '🍬 糖耐量检测', week: 24 },
  { label: '🌷 进入孕晚期', week: 28 },
  { label: '🧬 GBS 筛查', week: 35 },
  { label: '🎉 足月！（随时可出生）', week: 37 },
  { label: '👶 预产期', week: 40 },
]

function calcPregnancy() {
  if (!pregnancyLMP.value) return
  const lmp = new Date(pregnancyLMP.value + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const diffMs = today.getTime() - lmp.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  const weeks = Math.floor(diffDays / 7)
  const days = diffDays % 7

  const dueDate = new Date(lmp)
  dueDate.setDate(lmp.getDate() + 280)

  const totalWeeks = weeks + days / 7

  const milestones: Milestone[] = milestoneDefinitions.map(m => {
    const mDate = new Date(lmp)
    mDate.setDate(lmp.getDate() + m.week * 7)
    const passed = mDate < today && totalWeeks > m.week + 1
    const current = totalWeeks >= m.week && totalWeeks < m.week + 2
    return {
      label: m.label,
      week: m.week,
      weekLabel: `第 ${m.week} 周`,
      date: mDate,
      dateStr: formatDateCN(mDate),
      passed,
      current,
    }
  })

  pregnancyResult.value = {
    weeks: Math.max(0, weeks),
    days: Math.max(0, days),
    dueDate: formatDateCN(dueDate),
    milestones,
  }
}
</script>
