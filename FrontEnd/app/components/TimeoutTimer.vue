<script setup lang="ts">
import { useTimeout } from '../composables/useTimeout'

const emit = defineEmits<{
  stopped: []
}>()

const {
  isTimeoutActive,
  showTimeoutEnd,
  formattedTimeoutTime,
  stopTimeout,
} = useTimeout()

function handleStopTimeout() {
  stopTimeout()
  emit('stopped')
}
</script>

<template>
  <div class="text-center p-3 bg-red-50 border border-red-300 rounded-lg shadow w-32 mx-auto">
    <!-- Timeout sõnum või tavaline tekst -->
    <div v-if="showTimeoutEnd" class="mb-2 px-2 py-1 rounded bg-red-100 text-red-700 text-xs font-semibold">
      Timeout läbi
    </div>
    <p v-else-if="isTimeoutActive" class="text-sm font-bold text-red-700">TIMEOUT</p>
    <p v-else class="text-sm font-bold text-gray-500">Timeout valmis</p>
    
    <!-- Timeout aeg -->
    <p v-if="isTimeoutActive" class="text-2xl font-mono font-bold text-red-700 my-1">
      {{ formattedTimeoutTime }}
    </p>
    <p v-else class="text-2xl font-mono font-bold text-gray-400 my-1">--</p>
    
    <!-- Nupud -->
    <div class="flex gap-1 justify-center">
      <!-- START nupp eemaldatud -->
      <button 
        class="px-2 py-1 text-white rounded text-xs font-semibold transition-colors duration-200"
        :class="!isTimeoutActive ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-700 hover:bg-red-800'"
        @click="handleStopTimeout"
        :disabled="!isTimeoutActive"
      >
        STOP
      </button>
    </div>
  </div>
</template>