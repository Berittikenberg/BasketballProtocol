<script setup lang="ts">
import { computed } from 'vue'
import { usePlayerStore } from '~/stores/players'
import { loadProtocol } from '~/utils/protocolStorage'

const playerStore = usePlayerStore()
const protocolData = computed(() => loadProtocol())

const teamAScore = computed(() => playerStore.teamPoints(1))
const teamBScore = computed(() => playerStore.teamPoints(2))

const teamAName = computed(() => protocolData.value?.teamA?.name || 'Tiim A')
const teamBName = computed(() => protocolData.value?.teamB?.name || 'Tiim B')

</script>

<template>
  <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-6">
    <div class="flex items-center justify-center gap-6 px-8 py-6">
      <!-- Team A Score -->
      <div class="flex-1 flex flex-col items-center">
        <p class="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
          {{ teamAName }}
        </p>
        <p class="text-6xl font-bold text-gray-900 tabular-nums">
          {{ teamAScore }}
        </p>
      </div>

      <div class="flex-shrink-0">
        <p class="text-2xl font-bold text-gray-400">VS</p>
      </div>

      <!-- Team B Score -->
      <div class="flex-1 flex flex-col items-center">
        <p class="text-sm font-semibold text-gray-600 mb-2 uppercase tracking-wide">
          {{ teamBName }}
        </p>
        <p class="text-6xl font-bold text-gray-900 tabular-nums">
          {{ teamBScore }}
        </p>
      </div>
    </div>
  </div>
</template>

