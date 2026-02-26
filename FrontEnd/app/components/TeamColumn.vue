<script setup lang="ts">
import { computed, ref, onMounted, onUpdated, watch, nextTick } from 'vue'
import PlayerRow from './PlayerRow.vue'
import type { Player } from '../types/player'
import { usePlayerStore } from '../stores/players'
import { useGameClock } from '../composables/useGameClock'

const store = usePlayerStore()
const clock = useGameClock()

const props = defineProps<{
  name: string
  colorClass: string
  points: number
  errors: number
  players: Player[]
  teamId: number
  onUndo: (teamId: number) => void
}>()

const undoButton = ref<HTMLButtonElement | null>(null)
const undoButtonHeight = ref<number>(0)

function updateButtonWidth() {
  if (undoButton.value) {
    undoButtonHeight.value = undoButton.value.offsetHeight
  }
}

onMounted(() => {
  nextTick(() => {
    updateButtonWidth()
    if (undoButton.value) {
      const resizeObserver = new ResizeObserver(() => {
        updateButtonWidth()
      })
      resizeObserver.observe(undoButton.value)
    }
  })
})

const inGamePlayers = computed(() => {
  return [...props.players]
    .filter(p => p.inGame && !store.isRemoved(p.id))
    .sort((a, b) => 0)
})

const outOfGamePlayers = computed(() => {
  return [...props.players]
    .filter(p => !p.inGame || store.isRemoved(p.id))
    .sort((a, b) => {
      // Eemaldatud mängijad viimaseks
      const aRemoved = store.isRemoved(a.id)
      const bRemoved = store.isRemoved(b.id)
      if (aRemoved !== bRemoved) {
        return aRemoved ? 1 : -1
      }
      return 0
    })
})

</script>
<template>
  <div>
    <div class="flex justify-between items-center gap-2 mb-4">
      <div class="flex-1 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200 px-2 py-1.5 shadow-sm">
        <div class="flex flex-col items-center">
          <span class="text-[10px] font-semibold text-blue-700 uppercase tracking-wide mb-0.5">PUNKTID</span>
          <div class="text-xl font-bold text-blue-900 tabular-nums">{{ points }}</div>
        </div>
      </div>

      <div class="flex-1 bg-gradient-to-br from-red-50 to-red-100 rounded-lg border border-red-200 px-2 py-1.5 shadow-sm">
        <div class="flex flex-col items-center">
          <span class="text-[10px] font-semibold text-red-700 uppercase tracking-wide mb-0.5">VEAD</span>
          <div
            class="text-xl font-bold tabular-nums"
            :class="errors >= 5 ? 'text-red-800' : 'text-red-900'"
          >
            {{ errors }}
          </div>
        </div>
      </div>
      
      <!-- Tagasivõtmise nupp -->
      <button
        ref="undoButton"
        class="border border-orange-200 self-stretch text-xl font-bold bg-gradient-to-br from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 disabled:bg-gray-100 disabled:cursor-not-allowed rounded flex items-center justify-center shadow-sm"
        :style="{ width: undoButtonHeight + 'px' }"
        title="Võta tagasi viimane tegevus (punktid või viga)"
        :disabled="!store.canUndoActionForTeam(teamId) || clock.isGameOver.value"
        @click="onUndo(teamId)"
      > 
        ↶
      </button>
    </div>

    <!-- Active players (inGame) -->
    <div v-for="player in inGamePlayers" :key="player.id" class="mb-2">
      <PlayerRow :player="player" />
    </div>

    <!-- Separator between active and inactive players -->
    <div v-if="outOfGamePlayers.length > 0" class="my-3 border-t border-gray-300"></div>

    <!-- Inactive players (not inGame) -->
    <div v-for="player in outOfGamePlayers" :key="player.id" class="mb-2">
      <PlayerRow :player="player" />
    </div>
  </div>
</template>