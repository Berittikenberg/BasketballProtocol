<template>
  <div class="border border-gray-200 p-3 flex items-center justify-between gap-4 min-w-0 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow">
    <button 
      class="font-semibold whitespace-nowrap flex-shrink-0 text-left cursor-pointer px-3 py-1.5 rounded-lg transition-all"
      :class="[
        store.isRemoved(player.id) ? 'mr-0' : 'mr-4', 
        canTogglePlayer 
          ? (player.inGame ? 'text-black hover:bg-gray-50' : 'text-blue-600 hover:bg-blue-50') 
          : 'text-gray-400 cursor-not-allowed'
      ]"
      :disabled="!canTogglePlayer"
      @click="togglePlayer"
    >
      #{{ player.number }} | {{ player.name }}
    </button>
    <!-- Kõik nupud ühes reas -->
    <div v-if="!store.isRemoved(player.id)" class="flex items-center gap-2 flex-shrink-0">
      <!-- Punktinupud vasakul -->
      <div class="flex gap-2">
        <button
          class="px-4 py-2 font-semibold rounded-lg transition-all shadow-sm bg-white"
          :class="player.inGame && !clock.isGameOver.value 
            ? 'text-blue-600 hover:bg-blue-50 border-2 border-blue-300' 
            : 'bg-gray-100 text-gray-400 cursor-not-allowed border-2 border-gray-300'"
          :disabled="!player.inGame || clock.isGameOver.value"
          @click="addPoints(2)"
        >
          +2
        </button>
        <button
          class="px-4 py-2 font-semibold rounded-lg transition-all shadow-sm bg-white"
          :class="player.inGame && !clock.isGameOver.value 
            ? 'text-blue-600 hover:bg-blue-50 border-2 border-blue-300' 
            : 'bg-gray-100 text-gray-400 cursor-not-allowed border-2 border-gray-300'"
          :disabled="!player.inGame || clock.isGameOver.value"
          @click="addPoints(3)"
        >
          +3
        </button>
      </div>

      <FreeThrowModal
        :is-visible="showModal"
        :player-id="player.id"
        :players="opponentPlayers"
        @close="closeFoulModal"
        @confirm="handleFreeThrows"
      />

      <!-- VIGA nupp paremal -->
      <button
        class="px-4 py-2 font-semibold rounded-lg transition-all shadow-sm bg-white"
        :class="player.inGame && !clock.isGameOver.value 
          ? 'text-red-600 hover:bg-red-50 border-2 border-red-300' 
          : 'bg-gray-100 text-gray-400 cursor-not-allowed border-2 border-gray-300'"
        :disabled="!player.inGame || clock.isGameOver.value"
        @click="openFoulModal"
      >
        F {{ player.errors.length }}
      </button>
    </div>

    <div v-else class="flex items-center gap-2 flex-shrink-0">
      <div class="flex gap-2">
        <div class="px-4 py-2 opacity-0 pointer-events-none">
          +2
        </div>
        <div class="px-4 py-2 opacity-0 pointer-events-none">
          +3
        </div>
      </div>
      <div class="italic text-sm text-gray-500">
        Mängust eemaldatud
      </div>
      <div class="px-4 py-2 opacity-0 pointer-events-none">
        F 0
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlayerStore } from '../stores/players'
import type { Player } from '../types/player'
import FreeThrowModal from './FreeThrowModal.vue'
import { useGameClock } from '../composables/useGameClock'

const clock = useGameClock()

const store = usePlayerStore()
const props = defineProps<{ player: Player }>()

const showModal = ref(false)
const reservedActionId = ref<string | null>(null)

const canTogglePlayer = computed(() => {
  if (store.isRemoved(props.player.id)) return false
  if (props.player.inGame) return true
  return store.canAddPlayerToGame(props.player.team)
})

const opponentPlayers = computed(() =>
  store.players.filter(p => p.team !== props.player.team && p.inGame)
)

function handleFreeThrows(
  count: number,
  playerId: number,
  type: string,
  shooterId: number,
  results: (boolean | null)[]
) {
  const actionId = reservedActionId.value
  if (!actionId) return
  
  store.executeReservedModalAction(actionId, () => {
    // Salvestame vea juurde ka, mitu vabaviset anti (count)
    store.addError(playerId, type, count)
    store.checkRemoval(playerId)
    
    const scored = results.filter(r => r === true).length
    if (scored > 0) {
      store.addPoints(shooterId, scored)
    }
  })
  
  reservedActionId.value = null
}

function openFoulModal() {
  if (!props.player.inGame) return
  
  const actionId = store.reserveModalAction()
  if (!actionId) return
  
  reservedActionId.value = actionId
  showModal.value = true
}

function closeFoulModal() {
  showModal.value = false
  reservedActionId.value = null
}

function togglePlayer() {
  if (!canTogglePlayer.value) return
  store.togglePlayerInGame(props.player.id)
}

function addPoints(amount: number) {
  store.addPoints(props.player.id, amount)
}
</script>