import { ref, computed, onUnmounted } from 'vue'
import { TIMEOUT_DURATION_SECONDS } from '../constants/game'

// Globaalne state (singleton)
const timeoutTime = ref(0)
const timeoutIntervalId = ref<number | null>(null)
const isTimeoutActive = ref(false)
const showTimeoutEnd = ref(false)
let timeoutEndTimeout: ReturnType<typeof setTimeout> | null = null

export function useTimeout() {
  function startTimeout(duration: number = TIMEOUT_DURATION_SECONDS) {
    if (timeoutIntervalId.value !== null) return
    
    isTimeoutActive.value = true
    timeoutTime.value = duration
    showTimeoutEnd.value = false
    
    timeoutIntervalId.value = setInterval(() => {
      if (timeoutTime.value > 0) {
        timeoutTime.value--
      } else {
        stopTimeout()
        showTimeoutEnd.value = true
        if (timeoutEndTimeout) {
          clearTimeout(timeoutEndTimeout)
        }
        timeoutEndTimeout = setTimeout(() => {
          showTimeoutEnd.value = false
        }, 3000)
      }
    }, 1000)
  }

  function stopTimeout() {
    if (timeoutIntervalId.value !== null) {
      clearInterval(timeoutIntervalId.value)
      timeoutIntervalId.value = null
    }
    isTimeoutActive.value = false
  }

  const formattedTimeoutTime = computed(() => {
    return timeoutTime.value.toString().padStart(2, '0')
  })

    onUnmounted(() => {
    if (timeoutIntervalId.value !== null) {
      clearInterval(timeoutIntervalId.value)
      timeoutIntervalId.value = null
    }
    if (timeoutEndTimeout) {
      clearTimeout(timeoutEndTimeout)
      timeoutEndTimeout = null
    }
  })

  return {
    timeoutTime,
    isTimeoutActive,
    showTimeoutEnd,
    formattedTimeoutTime,
    startTimeout,
    stopTimeout,
  }
}
