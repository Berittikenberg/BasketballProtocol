<template>
  <div class="min-h-screen bg-gray-100 py-8">
    <div class="max-w-6xl mx-auto px-4">
      <!-- Game Information Header -->
      <GameInfo />
      
      <!-- Game Score -->
      <GameScore />
      
      <!-- Game Controls -->
      <div class="flex gap-4 items-start justify-center mb-8">
        <GameTimer />
      </div>
      
      <!-- Game Table -->
      <GameTable />

      <!-- Bottom actions -->
      <div class="mt-8 flex justify-end">
        <button
          type="button"
          class="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
          @click="handleSaveGame"
        >
          Salvesta mängu seis
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { isProtocolCreated } from '~/utils/protocolStorage'
import { usePlayerStore } from '~/stores/players'
import { saveGameResults } from '~/utils/gameResults'
import GameInfo from '~/components/GameInfo.vue'
import GameScore from '~/components/GameScore.vue'
import GameTimer from '~/components/GameTimer.vue'
import GameTable from '~/components/GameTable.vue'

const router = useRouter()
const playerStore = usePlayerStore()

onMounted(() => {
  // Check if protocol is created
  if (!isProtocolCreated()) {
    router.push('/create-protocol')
    return
  }

  // Reload players when protocol changes
  playerStore.reloadPlayers()
})

async function handleSaveGame() {
  try {
    const team1 = playerStore.teamPoints(1)
    const team2 = playerStore.teamPoints(2)
    await saveGameResults(team1, team2)
    alert('Mängu hetkeseis ja logi on salvestatud.')
  } catch (error) {
    console.error('Mängu salvestamine ebaõnnestus:', error)
  }
}
</script>