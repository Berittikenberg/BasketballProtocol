<script setup lang="ts">
import { computed } from 'vue'
import { usePlayerStore } from '~/stores/players'

const playerStore = usePlayerStore()
const leftPlayers = computed(() => playerStore.players.slice(0, 5))
const rightPlayers = computed(() => playerStore.players.slice(5))
</script>

<template>
  <div class="flex min-h-screen justify-center gap-4 px-8">
    <!-- Vasak tulp -->
    <div class="flex flex-col space-y-4 w-1/4">
      <div v-for="player in leftPlayers" :key="player.id" class="p-4 bg-gray-100 rounded-xl shadow text-black text-left">
        <p class="font-semibold">{{ player.name }}</p>
      </div>
    </div>

    <!-- Eraldusriba -->
    <div class="w-[2px] bg-gray-300"/>

    <!-- Parem tulp -->
    <div class="flex flex-col space-y-4 w-1/4">
      <div v-for="player in rightPlayers" :key="player.id" class="p-4 bg-gray-100 rounded-xl shadow text-black text-left">
        <p class="font-semibold">{{ player.name }}</p>
      </div>
    </div>
  </div>
</template>