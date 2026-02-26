<template>
  <div v-if="isVisible" class="fixed inset-0 z-50 flex items-center justify-center bg-transparent backdrop-blur-md">
    <div class="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 text-center">
      <!-- POOLAEG title -->
      <h2 class="text-4xl font-bold text-black mb-6">POOLAEG</h2>
      
      <!-- 15-minute countdown timer -->
      <div class="mb-6">
        <div class="text-6xl font-mono font-bold text-blue-600">
          {{ formattedTime }}
        </div>
      </div>
      
      <!-- Resume early button -->
      <button 
        class="px-8 py-3 bg-green-500 text-white rounded-lg font-semibold text-lg
               hover:bg-green-600 transition-colors duration-200 shadow-lg"
        @click="resumeGame"
      >
        Alusta mängu
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps<{
  isVisible: boolean
}>()

const emit = defineEmits<{
  resume: []
}>()

const time = ref(15 * 60) // 15 minutes in seconds
const intervalId = ref<number | null>(null)

const formattedTime = computed(() => {
  const minutes = Math.floor(time.value / 60).toString().padStart(2, '0')
  const seconds = (time.value % 60).toString().padStart(2, '0')
  return `${minutes}:${seconds}`
})

function startCountdown() {
  if (intervalId.value !== null) return
  
  intervalId.value = setInterval(() => {
    if (time.value > 0) {
      time.value--
    } else {
      // Auto-resume when countdown reaches 0
      resumeGame()
    }
  }, 1000)
}

function resumeGame() {
  if (intervalId.value !== null) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }
  emit('resume')
}

// Start countdown when modal becomes visible
onMounted(() => {
  if (props.isVisible) {
    startCountdown()
  }
})

// Watch for visibility changes to start countdown
watch(() => props.isVisible, (newValue) => {
  if (newValue) {
    time.value = 15 * 60 // Reset to 15 minutes
    startCountdown()
  }
})

onUnmounted(() => {
  if (intervalId.value !== null) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }
})
</script>
