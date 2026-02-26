<template>
  <div class="min-h-screen bg-gray-100 py-4 sm:py-8">
    <div class="max-w-4xl mx-auto px-3 sm:px-4">

      <div class="mb-4 sm:mb-6">
        <h1 class="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">{{ competitionName || 'Mängu nimetus puudub' }}</h1>
        <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 text-gray-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="text-gray-500 flex-shrink-0"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <p class="text-sm sm:text-base hidden sm:inline">{{ formattedDate }}</p>
          <p class="text-sm sm:text-base sm:hidden">{{ formattedDateShort }}</p>
          <span v-if="gameTime" class="text-gray-400 hidden sm:inline">•</span>
          <p v-if="gameTime" class="text-sm sm:text-base">{{ gameTime }}</p>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">

        <div v-if="competitionName" class="bg-gray-50 px-4 sm:px-6 py-2 sm:py-3 border-b border-gray-200">
          <p class="text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wide text-center">
            {{ competitionName }}
          </p>
        </div>

        <!-- Teams and Scores -->
        <div class="flex items-center justify-center gap-3 sm:gap-6 px-4 sm:px-8 py-6 sm:py-8">
          <div class="flex-1 flex flex-col items-center">
            <p class="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2 sm:mb-3 text-center">
              {{ teamAName }}
            </p>
            <p class="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 tabular-nums">
              {{ teamAScore }}
            </p>
          </div>

          <div class="flex-shrink-0">
            <p class="text-xl sm:text-2xl md:text-3xl font-bold text-gray-400">VS</p>
          </div>

          <div class="flex-1 flex flex-col items-center">
            <p class="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2 sm:mb-3 text-center">
              {{ teamBName }}
            </p>
            <p class="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 tabular-nums">
              {{ teamBScore }}
            </p>
          </div>
        </div>

        <!-- if game is over -->
        <div v-if="isGameOver" class="border-t border-gray-200 bg-black px-4 sm:px-6 py-3 sm:py-4 rounded-b-xl">
          <div class="text-center">
            <p class="text-base sm:text-lg font-semibold text-white">
              Lõppenud
            </p>
          </div>
        </div>

        <!-- if game hasn't started -->
        <div v-else-if="!hasGameStarted" class="border-t border-gray-200 bg-blue-600 px-4 sm:px-6 py-3 sm:py-4 rounded-b-xl">
          <div class="text-center">
            <p class="text-base sm:text-lg font-semibold text-white">
              Algab {{ gameTime || 'kellaaeg puudub' }}
            </p>
          </div>
        </div>

        <!-- if game has started -->
        <div v-else class="border-t border-gray-200 bg-gray-50 px-4 sm:px-6 py-3 sm:py-4">
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">

            <div class="flex items-center gap-2">
              <p class="text-xs sm:text-sm text-gray-600">Veerand</p>
              <p class="text-base sm:text-lg font-bold text-gray-800">
                <span v-if="periodType === 'overtime'">LISAAEG</span>
                <span v-else>{{ quarter }}</span>
              </p>
            </div>

            <!-- Timer -->
            <div class="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="text-gray-500 sm:w-5 sm:h-5"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <p class="text-xl sm:text-2xl font-mono font-bold text-gray-900">
                {{ formattedTime }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- tiimide columnid mängijatega -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mt-4">
        <div class="flex items-start justify-center gap-3 sm:gap-6 px-4 sm:px-8 py-6 sm:py-8">
          <!-- Team A -->
          <div class="flex-1 flex flex-col">
            <p class="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-3 text-center">
              {{ teamAName }}
            </p>
            <div class="space-y-2">
              <div
                v-for="(m, i) in teamAPlayers"
                :key="`A${i}`"
                class="flex justify-between items-center bg-gray-50 rounded-lg px-3 py-2 border border-gray-200"
              >
                <span class="font-medium text-gray-700">
                  #{{ m.jerseyNumber }} | {{ m.name }}
                </span>
                <em class="text-gray-600">
                  {{ m.errors?.length || 0 }} viga
                </em>
              </div>
            </div>
          </div>

          <!-- Team B -->
          <div class="flex-1 flex flex-col">
            <p class="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-3 text-center">
              {{ teamBName }}
            </p>
            <div class="space-y-2">
              <div
                v-for="(m, i) in teamBPlayers"
                :key="`B${i}`"
                class="flex justify-between items-center bg-gray-50 rounded-lg px-3 py-2 border border-gray-200"
              >
                <span class="font-medium text-gray-700">
                  #{{ m.jerseyNumber }} | {{ m.name }}
                </span>
                <em class="text-gray-600">
                  {{ m.errors?.length || 0 }} viga
                </em>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { onMounted } from 'vue'
import { usePlayerStore } from '~/stores/players'
import { loadProtocol } from '~/utils/protocolStorage'
import { useGameClock } from '~/composables/useGameClock'
import { QUARTER_DURATION_SECONDS } from '~/constants/game'


interface MemberWithHistory {
  name: string
  jerseyNumber: number | string
  inGame?: boolean
  pointsHistory?: { time: number; amount: number }[]
  errors?: { time: number; type?: string }[]
}

const playerStore = usePlayerStore()
const protocolData = computed(() => loadProtocol())

const { quarter, formattedTime, periodType, intervalId, isGameOver, time } = useGameClock()

const hasGameStarted = computed(() => {
  return !(
    quarter.value === 1 &&
    time.value === QUARTER_DURATION_SECONDS &&
    intervalId.value === null &&
    !isGameOver.value
  )
})

const competitionName = computed(() => protocolData.value?.competition || '')
const gameDate = computed(() => protocolData.value?.date || '')
const gameTime = computed(() => protocolData.value?.time || '')

const formattedDate = computed(() => {
  if (!gameDate.value) return 'Kuupäev puudub'
  
  const date = new Date(gameDate.value)
  
  const estonianMonths = [
    'jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni',
    'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'
  ]
  
  const estonianWeekdays = [
    'Pühapäev', 'Esmaspäev', 'Teisipäev', 'Kolmapäev',
    'Neljapäev', 'Reede', 'Laupäev'
  ]
  
  const weekday = estonianWeekdays[date.getDay()]
  const day = date.getDate()
  const month = estonianMonths[date.getMonth()]
  const year = date.getFullYear()
  
  return `${weekday}, ${day}. ${month} ${year}`
})

const formattedDateShort = computed(() => {
  if (!gameDate.value) return 'Kuupäev puudub'
  
  const date = new Date(gameDate.value)
  const day = date.getDate()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const year = date.getFullYear()
  
  return `${day}.${month}.${year}`
})

// Näita skoori jooksvalt otse mängijate punktidest
const teamAScore = computed(() => playerStore.teamPoints(1))
const teamBScore = computed(() => playerStore.teamPoints(2))
const teamAName = computed(() => protocolData.value?.teamA?.name || 'Tiim A')
const teamBName = computed(() => protocolData.value?.teamB?.name || 'Tiim B')

// Loeme mängijad otse Pinia store'ist, et vead ja punktid oleksid
// protokolli/spektatori lehel jooksvalt nähtavad
const teamAPlayers = computed<MemberWithHistory[]>(() => {
  return playerStore.players
    .filter(p => p.team === 1)
    .map(p => ({
      name: p.name,
      jerseyNumber: p.number,
      inGame: p.inGame,
      pointsHistory: p.pointsHistory,
      errors: p.errors,
    }))
})

const teamBPlayers = computed<MemberWithHistory[]>(() => {
  return playerStore.players
    .filter(p => p.team === 2)
    .map(p => ({
      name: p.name,
      jerseyNumber: p.number,
      inGame: p.inGame,
      pointsHistory: p.pointsHistory,
      errors: p.errors,
    }))
})

onMounted(() => {
  // Lae algsed mängijad protokollist store'i
  playerStore.initFromProtocolClient()
})

</script>
