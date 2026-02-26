<template>
  <div class="overflow-x-auto">
    <table class="w-full border-collapse">
      <thead>
        <tr>
          <th class="px-2 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide border-b border-gray-200">
            Mängija
          </th>
          <th 
            v-for="(quarterStart, index) in quarterStarts" 
            :key="index"
            class="px-2 py-2 text-center text-xs font-semibold uppercase tracking-wide border-b border-gray-200"
            :class="getQuarterHeaderClass(index)"
          >
            {{ getQuarterLabel(index) }}
          </th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-100">
        <tr v-for="player in players" :key="player.id" class="hover:bg-gray-50 transition-colors">
          <td class="px-2 py-2 text-xs font-medium text-gray-900 border-r border-gray-100">
            {{ player.number }}
          </td>
          <td 
            v-for="(quarterStart, quarterIndex) in quarterStarts" 
            :key="quarterIndex"
            class="px-2 py-2 text-center text-xs text-gray-700 border-r border-gray-100"
          >
            <div class="space-y-0.5">
              <div 
                v-for="(error, errorIndex) in getPlayerErrorsForQuarter(player, quarterIndex)" 
                :key="errorIndex"
                class="text-xs leading-tight"
              >
                {{ formatError(error, quarterIndex) }}
              </div>
              <div v-if="getPlayerErrorsForQuarter(player, quarterIndex).length === 0" class="text-gray-300 text-xs">
                -
              </div>
            </div>
          </td>
        </tr>
        <!-- Summary row -->
        <tr class="bg-gray-50 font-semibold border-t-2 border-gray-300">
          <td class="px-2 py-2 text-xs text-gray-900 border-r border-gray-200">
            KOKKU
          </td>
          <td 
            v-for="(quarterStart, quarterIndex) in quarterStarts" 
            :key="quarterIndex"
            class="px-2 py-2 text-center text-xs text-gray-900 border-r border-gray-200"
          >
            {{ getTotalErrorsForQuarter(quarterIndex) }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Player } from '~/types/player'
import { QUARTER_DURATION_SECONDS } from '~/constants/game'

interface Props {
  players: Player[]
  quarterStarts: number[]
}

const props = defineProps<Props>()

// Kasuta sama veerandi kestust, mida mängukell (sekundites)
const QUARTER_DURATION_MS = QUARTER_DURATION_SECONDS * 1000

function getQuarterLabel(index: number): string {
  if (index === 0) return '1. veerand'
  if (index === 1) return '2. veerand'
  if (index === 2) return '3. veerand'
  if (index === 3) return '4. veerand'
  return `${index + 1}. veerand`
}

function getQuarterHeaderClass(index: number): string {
  const colors: string[] = [
    'bg-blue-100 text-blue-800',
    'bg-green-100 text-green-800',
    'bg-blue-100 text-blue-800',
    'bg-green-100 text-green-800'
  ]
  return colors[index % colors.length] || 'bg-gray-100 text-gray-800'
}

function formatTime(timestamp: number): string {
  if (!props.quarterStarts || props.quarterStarts.length === 0) {
    return '00:00'
  }

  const gameStartTime = props.quarterStarts[0]
  const baseTime = gameStartTime ?? 0

  const totalMilliseconds = timestamp - baseTime
  const totalSeconds = Math.floor(totalMilliseconds / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function formatQuarterTime(timestamp: number, quarterIndex: number): string {
  if (!props.quarterStarts || props.quarterStarts.length === 0) {
    return '00:00'
  }

  const quarterStart = props.quarterStarts[quarterIndex] ?? props.quarterStarts[0]
  const elapsedMs = timestamp - quarterStart
  const elapsedSeconds = Math.max(0, Math.floor(elapsedMs / 1000))

  // Kuvame: kui palju aega on veerandi algusest möödas
  const minutes = Math.floor(elapsedSeconds / 60)
  const seconds = elapsedSeconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function getPlayerErrorsForQuarter(player: Player, quarterIndex: number): Array<{ time: number; type?: string; freeThrows?: number }> {
  if (quarterIndex >= props.quarterStarts.length) return []
  
  const quarterStart = props.quarterStarts[quarterIndex]
  if (quarterStart === undefined) return []
  
  const quarterEnd = quarterIndex < props.quarterStarts.length - 1 
    ? props.quarterStarts[quarterIndex + 1] 
    : quarterStart + QUARTER_DURATION_MS

  if (quarterEnd === undefined) return []

  const errors = player.errors.filter(error => {
    return error.time >= quarterStart && error.time < quarterEnd
  })

  return errors
}

function formatError(error: { time: number; type?: string; freeThrows?: number }, quarterIndex: number): string {
  const errorType = error.type || 'U'
  
  const player = props.players.find(p => p.errors.some(e => e.time === error.time))
  if (!player) return buildErrorLabel(error, errorType, quarterIndex)
  
  const quarterStart = props.quarterStarts[quarterIndex]
  if (quarterStart === undefined) return buildErrorLabel(error, errorType, quarterIndex)
  
  const quarterEnd = quarterIndex < props.quarterStarts.length - 1 
    ? props.quarterStarts[quarterIndex + 1] 
    : quarterStart + QUARTER_DURATION_MS
  
  if (quarterEnd === undefined) return buildErrorLabel(error, errorType, quarterIndex)
  
  const errorsBeforeThis = player.errors.filter(e => 
    e.time >= quarterStart && 
    e.time < quarterEnd && 
    e.time < error.time && 
    e.type === errorType
  ).length
  
  const errorCount = errorsBeforeThis + 1
  return buildErrorLabel(error, `${errorType}${errorCount}`, quarterIndex)
}

function buildErrorLabel(error: { time: number; freeThrows?: number }, typeLabel: string, quarterIndex: number): string {
  const base = `${formatQuarterTime(error.time, quarterIndex)} ${typeLabel}`
  if (error.freeThrows && error.freeThrows > 0) {
    // Näita vabavisete arvu lihtsalt numbrina kohe tüübi järel, nt "U1 3"
    return `${base} ${error.freeThrows}`
  }
  return base
}

function getTotalErrorsForQuarter(quarterIndex: number): number {
  let total = 0
  props.players.forEach(player => {
    total += getPlayerErrorsForQuarter(player, quarterIndex).length
  })
  return total
}
</script>

