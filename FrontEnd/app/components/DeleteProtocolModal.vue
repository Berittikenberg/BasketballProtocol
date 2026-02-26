<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 flex items-center justify-center z-50"
      @click.self="closeModal"
    >
      <div
        class="bg-white rounded-lg shadow-2xl p-6 max-w-md w-full mx-4 border-2 border-gray-200"
        @click.stop
      >
        <h3 class="text-lg font-bold text-gray-900 mb-4">Kustuta protokoll</h3>
        <p class="text-gray-700 mb-6">
          Kas oled kindel, et soovid seda protokolli kustutada?
        </p>
        <div class="flex justify-end gap-3">
          <button
            @click="closeModal"
            class="px-4 py-2 text-sm font-semibold bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            TÜHISTA
          </button>
          <button
            @click="handleDelete"
            :disabled="isDeleting"
            class="px-4 py-2 text-sm font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isDeleting">Kustutamine...</span>
            <span v-else>KUSTUTA</span>
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  isOpen: boolean
  protocolId: number | null
}>()

const emit = defineEmits<{
  close: []
  confirm: [id: number]
}>()

const isDeleting = ref(false)

function closeModal() {
  if (!isDeleting.value) {
    emit('close')
  }
}

async function handleDelete() {
  if (!props.protocolId || isDeleting.value) return
  
  isDeleting.value = true
  try {
    emit('confirm', props.protocolId)
  } finally {
    isDeleting.value = false
  }
}
</script>

