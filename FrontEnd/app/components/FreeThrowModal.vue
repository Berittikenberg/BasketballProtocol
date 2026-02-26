<template>
  <div v-if="isVisible" class="fixed inset-0 z-50 flex items-center justify-center bg-black/15 backdrop-blur-md">
    <div class="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-xl w-full mx-6 text-center">
      <!-- Pealkiri -->
      <h2 class="text-3xl font-bold text-black mb-6">VABAVISKED</h2>

      <!-- Veatüüp -->
      <div class="flex justify-center gap-3 md:gap-4 mb-6 whitespace-nowrap">
        <button
          v-for="type in foulTypes"
          :key="type.code"
          :class="[
            'px-4 py-2 rounded-lg font-bold border transition-colors',
            selectedType === type.code
              ? 'bg-blue-500 text-white border-blue-600'
              : 'bg-gray-100 hover:bg-gray-200 border-gray-300'
          ]"
          @click="selectedType = type.code"
        >
          {{ type.label }} ({{ type.code }})
        </button>
      </div>

      <!-- Mängija valik -->
      <div v-if="selectedType" class="mb-6 flex items-center gap-3 justify-center">
        <label class="font-semibold">Kellele viga tehti</label>
        <select v-model="selectedPlayerId" class="border rounded-lg p-2">
          <option disabled value="">-- vali mängija --</option>
          <option
            v-for="p in players"
            :key="p.id"
            :value="p.id"
          >
            #{{ p.number }} | {{ p.name }}
          </option>
        </select>
      </div>

      <!-- Vabavisete arv -->
      <div v-if="selectedPlayerId" class="mb-6 flex items-center gap-4 justify-center">
        <label class="font-semibold whitespace-nowrap">Vali vabavisete arv</label>
        <div class="flex gap-3">
          <button
            v-for="n in [0, 1, 2, 3]"
            :key="n"
            :class="[
              'px-4 py-2 border rounded-lg font-bold',
              selectedThrows === n
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 hover:bg-gray-200'
            ]"
            @click="selectedThrows = n"
          >
            {{ n }}
          </button>
        </div>
      </div>

      <!-- Vabavisete tulemused -->
      <div v-if="selectedThrows !== null && selectedThrows > 0" class="mb-6">
        <div class="flex flex-col gap-2">
          <div
            v-for="i in selectedThrows"
            :key="i"
            class="flex items-center gap-4 justify-center"
          >
            <span>Vise {{ i }}:</span>
            <button
              :class="[
                'px-3 py-1 border rounded',
                freeThrowResults[i-1] === true
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              ]"
              @click="freeThrowResults[i-1] = true"
            >
              Sisse
            </button>
            <button
              :class="[
                'px-3 py-1 border rounded',
                freeThrowResults[i-1] === false
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              ]"
              @click="freeThrowResults[i-1] = false"
            >
              Mööda
            </button>
          </div>
        </div>
      </div>

      <!-- Nupud -->
      <div class="mt-8 flex flex-wrap gap-3 justify-center">
        <button
          class="px-6 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 shadow disabled:opacity-50"
          :disabled="!canConfirm"
          @click="confirm"
        >
          Kinnita
        </button>
        <button
          class="px-6 py-2 border rounded-lg font-semibold hover:bg-gray-100"
          @click="$emit('close')"
        >
          Loobu
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { Player } from '~/types/player'

const props = defineProps<{
  isVisible: boolean
  playerId: number
  players: Player[]
}>()

const foulTypes = [
  { code: 'P', label: 'Isiklik viga' },
  { code: 'U', label: 'Ebasportlik viga' },
  { code: 'I', label: 'Tehniline viga' }
] as const

const selectedType = ref<'P' | 'U' | 'I' | ''>('')
const selectedPlayerId = ref<number | ''>('')
const selectedThrows = ref<number | null>(null)
const freeThrowResults = ref<(boolean | null)[]>([])

watch(selectedThrows, (newVal) => {
  freeThrowResults.value = newVal === null ? [] : Array(newVal).fill(null)
})

watch(() => props.isVisible, (visible) => {
  if (visible) {
    selectedType.value = ''
    selectedPlayerId.value = ''
    selectedThrows.value = null
    freeThrowResults.value = []
  }
})

const resultsComplete = computed(() =>
  (selectedThrows.value ?? 0) === 0 ||
  (freeThrowResults.value.length === (selectedThrows.value ?? 0) &&
   freeThrowResults.value.every(v => v !== null))
)

const canConfirm = computed(() =>
  !!selectedType.value &&
  selectedPlayerId.value !== '' &&
  selectedThrows.value !== null &&
  resultsComplete.value
)

const emit = defineEmits<{
  close: []
  confirm: [count: number, playerId: number, type: string, shooterId: number, results: (boolean | null)[]]
}>()

function confirm() {
  if (!canConfirm.value || selectedPlayerId.value === '') return

  emit(
    'confirm',
    selectedThrows.value ?? 0,
    props.playerId,
    selectedType.value,
    selectedPlayerId.value as number,
    freeThrowResults.value
  )
  emit('close')
}
</script>
