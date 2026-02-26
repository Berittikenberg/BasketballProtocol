<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useGameClock } from '../composables/useGameClock'
import { useTimeout } from '../composables/useTimeout'
import HalftimeModal from './HalftimeModal.vue'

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

// Toggle start/stop button
function toggleTimer() {
  if (isTimerRunning.value) {
    stopTimer()
  } else {
    startTimer()
  }
}

function handleHalftimeResume() {
  resumeFromHalftime()
}

function handleTimeoutStopped() {
  showTimeout.value = false
}

function toggleTimeout() {
  if (!showTimeout.value) {
    showTimeout.value = true
    timeout.startTimeout()
  } else {
    showTimeout.value = false
    timeout.stopTimeout()
  }
}

watch(() => timeout.isTimeoutActive.value, (isActive) => {
  if (!isActive && showTimeout.value) {
    setTimeout(() => {
      showTimeout.value = false
    }, 1000)
  }
})

// Kui timeout käivitub, peata mänguaeg
watch(timeout.isTimeoutActive, (isActive) => {
  if (isActive) {
    stopTimer()
  }
})
</script>

<template>
  <div class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
    <!-- Main Timer Bar -->
    <div class="flex items-center py-4 gap-6 pr-6 pl-0">
      <!-- Left: Quarter/Period Info -->
      <div class="flex-shrink-0 w-24 pl-6">
        <transition name="fade">
          <div v-if="showQuarterChange" class="text-center">
            <p class="text-xs text-gray-500 mb-1">Teade</p>
            <p class="text-sm font-semibold text-green-600">{{ quarterChangeMessage }}</p>
          </div>
          <div v-else class="text-center">
            <p class="text-xs text-gray-500 mb-1">Veerand</p>
            <p class="text-lg font-bold text-gray-800">
              <span v-if="periodType === 'overtime'">LISAAEG</span>
              <span v-else>{{ quarter }}</span>
            </p>
          </div>
        </transition>
      </div>

      <!-- Center: Timer Display -->
      <div class="flex-1 flex items-center justify-center">
        <p class="text-5xl font-mono font-bold text-gray-900 tracking-wider">
          {{ formattedTime }}
        </p>
      </div>

      <!-- Right: Start/Stop and Timeout Buttons -->
      <div class="flex-shrink-0 flex items-center gap-3 mr-0">
        <!-- Start/Stop Button -->
        <button
          @click="toggleTimer"
          :disabled="isGameOver"
          class="w-12 h-12 rounded-lg font-semibold text-white transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          :class="isTimerRunning 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-green-500 hover:bg-green-600'"
          :title="isTimerRunning ? 'STOP' : 'START'"
        >
          <svg
            v-if="!isTimerRunning"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="text-white"
          >
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="text-white"
          >
            <rect x="6" y="4" width="4" height="16"></rect>
            <rect x="14" y="4" width="4" height="16"></rect>
          </svg>
        </button>

        <!-- Timeout Button and Timer -->
        <div class="flex items-center gap-3">
          <button
            @click="toggleTimeout"
            :disabled="isTimeoutDisabled || isGameOver"
            class="w-12 h-12 rounded-lg font-semibold text-white transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            :class="timeout.isTimeoutActive.value 
              ? 'bg-red-500 hover:bg-red-600' 
              : 'bg-orange-500 hover:bg-orange-600'"
            title="TIMEOUT"
          >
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
              class="text-white"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </button>
          
          <!-- Timeout Timer Display -->
          <div v-if="timeout.isTimeoutActive.value" class="flex flex-col">
            <p class="text-xs text-gray-500 mb-1">Aeg</p>
            <p class="text-2xl font-mono font-bold text-red-600">
              {{ timeout.formattedTimeoutTime.value }}
            </p>
          </div>
          <div v-else-if="timeout.showTimeoutEnd.value" class="flex items-center">
            <p class="text-xs text-red-500 font-semibold">Läbi</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Halftime Modal -->
  <HalftimeModal 
    :is-visible="isHalftime" 
    @resume="handleHalftimeResume" 
  />
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>