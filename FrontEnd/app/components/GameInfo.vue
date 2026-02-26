<template>
  <div class="bg-white rounded-xl shadow mb-6">
    <button
      @click="isOpen = !isOpen"
      class="w-full flex items-center justify-between py-3 px-4 text-left hover:bg-gray-50 transition-colors rounded-t-xl"
    >
      <h2 class="text-base font-semibold text-gray-800">Mängu üldandmed</h2>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        :class="{ 'transform rotate-180': isOpen }"
        class="transition-transform text-gray-600"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>

    <div v-if="isOpen" class="px-6 pb-6 border-t border-gray-200">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
        <div>
          <p class="text-sm">
            <span class="text-gray-500">Protokolli nr:</span>
            <span class="font-semibold ml-2">{{ matchInfo.protocolNumber }}</span>
          </p>
        </div>
        <div>
          <p class="text-sm">
            <span class="text-gray-500">Kuupäev:</span>
            <span class="font-semibold ml-2">{{ matchInfo.date }}</span>
          </p>
        </div>
        <div>
          <p class="text-sm">
            <span class="text-gray-500">Kellaaeg:</span>
            <span class="font-semibold ml-2">{{ matchInfo.time }}</span>
          </p>
        </div>
        <div>
          <p class="text-sm">
            <span class="text-gray-500">Koht:</span>
            <span class="font-semibold ml-2">{{ matchInfo.venue }}</span>
          </p>
        </div>
        <div>
          <p class="text-sm">
            <span class="text-gray-500">Peakohtunik:</span>
            <span class="font-semibold ml-2">{{ matchInfo.headReferee }}</span>
          </p>
        </div>
        <div>
          <p class="text-sm">
            <span class="text-gray-500">Kohtunikud:</span>
            <span class="font-semibold ml-2">{{ matchInfo.referees }}</span>
          </p>
        </div>
        <div>
          <p class="text-sm">
            <span class="text-gray-500">Võistluse nimetus:</span>
            <span class="font-semibold ml-2">{{ matchInfo.competition }}</span>
          </p>
        </div>
        <div>
          <p class="text-sm">
            <span class="text-gray-500">{{ matchInfo.teamAName }} treener:</span>
            <span class="font-semibold ml-2">{{ matchInfo.teamACoach }}</span>
          </p>
        </div>
        <div>
          <p class="text-sm">
            <span class="text-gray-500">{{ matchInfo.teamBName }} treener:</span>
            <span class="font-semibold ml-2">{{ matchInfo.teamBCoach }}</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { loadProtocol } from '~/utils/protocolStorage'

const isOpen = ref(false)

// Load protocol data from storage
const protocolData = computed(() => loadProtocol())

const matchInfo = computed(() => {
  if (!protocolData.value) {
    return {
      competition: '',
      date: '',
      time: '',
      protocolNumber: '',
      venue: '',
      headReferee: '',
      referees: '',
      teamAName: '',
      teamACoach: '',
      teamBName: '',
      teamBCoach: ''
    }
  }

  // Format date from YYYY-MM-DD to DD.MM.YY
  const formatDate = (dateStr: string) => {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    const day = date.getDate().toString().padStart(2, '0')
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const year = date.getFullYear().toString().slice(-2)
    return `${day}.${month}.${year}`
  }

  // Format time from HH:MM to HH:MM
  const formatTime = (timeStr: string) => {
    if (!timeStr) return ''
    return timeStr
  }

  return {
    competition: protocolData.value.competition || '',
    date: formatDate(protocolData.value.date),
    time: formatTime(protocolData.value.time),
    protocolNumber: protocolData.value.protocolNumber || '',
    venue: protocolData.value.venue || '',
    headReferee: protocolData.value.headReferee || '',
    referees: protocolData.value.referees?.filter((r: string) => r.trim()).join(', ') || '',
    teamAName: protocolData.value.teamA?.name || '',
    teamACoach: protocolData.value.teamA?.coach || '',
    teamBName: protocolData.value.teamB?.name || '',
    teamBCoach: protocolData.value.teamB?.coach || ''
  }
})
</script>
