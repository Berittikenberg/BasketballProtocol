<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGameClock } from '../composables/useGameClock'

import HalftimeModal from './HalftimeModal.vue'
import TimeoutTimer from './TimeoutTimer.vue'

const {
  quarter,
  formattedTime,
  startTimer,
  stopTimer,
  showQuarterChange,
  quarterChangeMessage,
  periodType,
  isHalftime,
  resumeFromHalftime,
  intervalId,
  timeout,
  isGameOver,
  isTimeoutDisabled,
} = useGameClock()

const showTimeout = ref(false)

// Check if timer is actually running (has active interval)
const isTimerRunning = computed(() => {
  return intervalId.value !== null
})

const isTimerStopped = computed(() => {
  return intervalId.value === null
})

function handleHalftimeResume() {
  resumeFromHalftime()
}

function handleTimeoutStopped() {
  showTimeout.value = false
}

function toggleTimeout() {
  if (!showTimeout.value) {
    // Show timeout component and start timeout immediately
    showTimeout.value = true
    timeout.startTimeout()
  } else {
    // Hide timeout component and stop timeout
    showTimeout.value = false
    timeout.stopTimeout()
  }
}

// Watch for timeout end to hide the component
watch(() => timeout.isTimeoutActive.value, (isActive) => {
  if (!isActive && showTimeout.value) {
    // Timeout ended, hide the component after a short delay
    setTimeout(() => {
      showTimeout.value = false
    }, 1000)
  }
})
</script>

<template>
  <div class="text-center p-4 bg-white border border-gray-400 rounded-xl shadow w-64 mx-auto">
    <transition name="fade">
      <div v-if="showQuarterChange" class="mb-2 px-3 py-2 rounded-lg bg-white border border-green-500 text-black text-sm font-semibold shadow">
        {{ quarterChangeMessage }}
      </div>
      <p v-else class="text-xl font-bold text-black">
        <span v-if="periodType === 'overtime'">LISAAEG</span>
        <span v-else>Veerand: {{ quarter }}</span>
      </p>
    </transition>
    <p class="text-4xl font-mono font-bold text-black my-2">{{ formattedTime }}</p>
    <div class="mt-4 flex justify-around">
      <button 
        class="px-4 py-2 font-semibold rounded transition-colors duration-200"
        :class="isTimerRunning || isGameOver ? 'bg-gray-400 text-gray-200 cursor-not-allowed' : 'bg-green-500 text-white hover:bg-green-600'"
        :disabled="isTimerRunning || isGameOver"
        @click="startTimer"
      >
        START
      </button>
      <button 
        class="px-4 py-2 font-semibold rounded transition-colors duration-200"
        :class="isTimerStopped || isGameOver ? 'bg-gray-400 text-gray-200 cursor-not-allowed' : 'bg-red-500 text-white hover:bg-red-600'"
        :disabled="isTimerStopped || isGameOver"
        @click="stopTimer"
      >
        STOP
      </button>
    </div>
    
    <!-- TIMEOUT Button -->
    <div class="mt-3">
      <button 
        class="px-4 py-2 bg-orange-500 text-white rounded font-semibold hover:bg-orange-600 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
        :disabled="isTimeoutDisabled"
        @click="toggleTimeout"
      >
        TIMEOUT
      </button>
    </div>
  </div>
  
  <!-- Timeout Timer (conditional) -->
  <div v-if="showTimeout" class="mt-4">
    <TimeoutTimer @stopped="handleTimeoutStopped" />
  </div>
  
  <!-- Halftime Modal -->
  <HalftimeModal 
    :is-visible="isHalftime" 
    @resume="handleHalftimeResume" 
  />
</template>


