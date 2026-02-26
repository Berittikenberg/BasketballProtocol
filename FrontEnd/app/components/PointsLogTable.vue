<template>
  <div class="overflow-x-auto">
    <table class="w-full border-collapse">
      <thead>
        <tr>
          <th class="px-2 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide border-b border-gray-200">
            Aeg
          </th>
          <th class="px-2 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide border-b border-gray-200">
            Mängija
          </th>
          <th class="px-2 py-2 text-center text-xs font-semibold text-gray-600 uppercase tracking-wide border-b border-gray-200">
            Punktid
          </th>
          <th class="px-2 py-2 text-center text-xs font-semibold text-gray-600 uppercase tracking-wide border-b border-gray-200">
            Kogupunktid
          </th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-100">
        <tr v-for="(point, index) in sortedPoints" :key="index" class="hover:bg-gray-50 transition-colors">
          <td class="px-2 py-2 text-xs text-gray-900 border-r border-gray-100">
            {{ formatTime(point.time) }}
          </td>
          <td class="px-2 py-2 text-xs text-gray-900 border-r border-gray-100">
            #{{ point.playerNumber }}
          </td>
          <td class="px-2 py-2 text-center text-xs text-gray-700 border-r border-gray-100">
            +{{ point.amount }}
          </td>
          <td class="px-2 py-2 text-center text-xs font-medium text-gray-900">
            {{ point.cumulativePoints }}
          </td>
        </tr>
        <tr v-if="sortedPoints.length === 0" class="hover:bg-gray-50">
          <td colspan="4" class="px-2 py-4 text-center text-xs text-gray-400">
            Punkte pole veel salvestatud
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Player } from '~/types/player'

interface Props {
  players: Player[]
  quarterStarts: number[]
}

const props = defineProps<Props>()

interface PointLogEntry {
  time: number
  playerNumber: number
  amount: number
  cumulativePoints: number
}

const sortedPoints = computed(() => {
  const allPoints: PointLogEntry[] = []
  let cumulativeTotal = 0

  props.players.forEach(player => {
    if (player.pointsHistory && player.pointsHistory.length > 0) {
      player.pointsHistory.forEach(point => {
        allPoints.push({
          time: point.time,
          playerNumber: player.number,
          amount: point.amount,
          cumulativePoints: 0 // Arvutatakse hiljem
        })
      })
    }
  })

  allPoints.sort((a, b) => a.time - b.time)

  allPoints.forEach(point => {
    cumulativeTotal += point.amount
    point.cumulativePoints = cumulativeTotal
  })

  return allPoints
})

function formatTime(timestamp: number): string {
  const allTimes = props.players.flatMap(player =>
    (player.pointsHistory || []).map(p => p.time)
  )

  if (allTimes.length === 0) {
    return '00:00'
  }

  const maxTime = Math.max(...allTimes)

  // Uued protokollid: aeg on mängu-sisene millisekundite arv alates mängu algusest
  if (maxTime < 1e10) {
    const totalSeconds = Math.floor(timestamp / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  // Vana stiil (Date.now): arvuta aeg kõige varasema punktiaja suhtes
  const gameStartTime = Math.min(...allTimes)
  const totalMilliseconds = timestamp - gameStartTime
  const totalSeconds = Math.floor(totalMilliseconds / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
</script>

