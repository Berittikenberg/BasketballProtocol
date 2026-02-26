<template>
  <div class="min-h-screen bg-gray-100 py-8">
    <div class="max-w-full mx-auto px-6">
      <h1 class="text-2xl font-bold text-center mb-8">PROTOKOLLID</h1>

      <!-- Protocol List -->
      <div class="bg-white rounded-xl shadow">
        <div class="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 class="text-xl font-semibold">Protokollide nimekiri</h2>
          <button
            @click="router.push('/create-protocol')"
            class="px-5 py-2.5 text-sm font-bold bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 transform hover:scale-105"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            LISA UUS PROTOKOLL
          </button>
        </div>
        
        <div>
          <table class="w-full table-auto">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                  Protokolli nr
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[150px]">
                  Võistlus
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-28">
                  Kuupäev
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                  Võistkond A
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                  Võistkond B
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                  Tulemus
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                  Kohtunik
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                  Tegevused
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="protocol in paginatedProtocols" :key="protocol.id" class="hover:bg-gray-50">
                <td class="px-4 py-4 text-sm font-medium text-gray-900">
                  {{ protocol.protocolNumber }}
                </td>
                <td class="px-4 py-4 text-sm text-gray-900">
                  {{ protocol.competition }}
                </td>
                <td class="px-4 py-4 text-sm text-gray-900">
                  {{ protocol.date }}
                </td>
                <td class="px-4 py-4 text-sm text-gray-900">
                  {{ protocol.teamAName }}
                </td>
                <td class="px-4 py-4 text-sm text-gray-900">
                  {{ protocol.teamBName }}
                </td>
                <td class="px-4 py-4 text-sm text-gray-900">
                  <span v-if="protocol.teamAScore !== null && protocol.teamAScore !== undefined && protocol.teamBScore !== null && protocol.teamBScore !== undefined" class="font-semibold">
                    {{ protocol.teamAScore }} - {{ protocol.teamBScore }}
                  </span>
                  <span v-else class="text-gray-400">-</span>
                </td>
                <td class="px-4 py-4 text-sm text-gray-900">
                  {{ protocol.headReferee }}
                </td>
                <td class="px-4 py-4 text-sm font-medium">
                  <div class="flex items-center gap-3">
                    <button 
                      @click="viewProtocol(protocol.id)"
                      class="text-blue-600 hover:text-blue-900 transition-colors p-1"
                      title="Vaata"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M7 17L17 7"></path>
                        <path d="M7 7h10v10"></path>
                      </svg>
                    </button>
                    <button
                      @click="openDeleteModal(protocol.id)"
                      class="text-red-600 hover:text-red-900 transition-colors p-1"
                      title="Kustuta"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <!-- Pagination -->
        <div class="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div class="text-sm text-gray-700">
            Kuvatakse {{ protocols.length }} / {{ protocols.length }} protokollist
          </div>
          <div class="flex items-center gap-2">
            <button
              @click="currentPage = 1"
              :disabled="currentPage === 1"
              class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Esimene
            </button>
            <button
              @click="currentPage--"
              :disabled="currentPage === 1"
              class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <span class="px-4 py-2 text-sm font-medium text-gray-700">
              Leht {{ currentPage }} / {{ totalPages }}
            </span>
            <button
              @click="currentPage++"
              :disabled="currentPage === totalPages"
              class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
            <button
              @click="currentPage = totalPages"
              :disabled="currentPage === totalPages"
              class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Viimane
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <DeleteProtocolModal
      :is-open="isDeleteModalOpen"
      :protocol-id="selectedProtocolId"
      @close="closeDeleteModal"
      @confirm="handleDeleteProtocol"
    />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { computed, onMounted, watch } from 'vue'
import { getAllProtocolsFromBackend, deleteProtocolFromBackend, type ProtocolResponse } from '~/utils/apiClient'
import DeleteProtocolModal from '~/components/DeleteProtocolModal.vue'

const router = useRouter()

// Pagination state
const currentPage = ref(1)
const itemsPerPage = ref(10)

// Protocols data
const protocols = ref<ProtocolResponse[]>([])
const isLoading = ref(false)

// Delete modal state
const isDeleteModalOpen = ref(false)
const selectedProtocolId = ref<number | null>(null)

// Load protocols from backend
async function loadProtocols() {
  isLoading.value = true
  try {
    const data = await getAllProtocolsFromBackend()
    protocols.value = data
  } catch (error) {
    console.error('Failed to load protocols:', error)
    protocols.value = []
  } finally {
    isLoading.value = false
  }
}

// Load protocols on mount
onMounted(() => {
  loadProtocols()
})

// Watch for route changes to reload protocols (e.g., when coming back from create-protocol)
watch(() => router.currentRoute.value.path, (newPath) => {
  if (newPath === '/protocols') {
    loadProtocols()
  }
}, { immediate: true })

// Pagination computed properties
const totalPages = computed(() => Math.ceil(protocols.value.length / itemsPerPage.value))

const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage.value)
const endIndex = computed(() => Math.min(startIndex.value + itemsPerPage.value, protocols.value.length))

const paginatedProtocols = computed(() => {
  const start = startIndex.value
  const end = startIndex.value + itemsPerPage.value
  return protocols.value.slice(start, end)
})

function openDeleteModal(protocolId: number) {
  selectedProtocolId.value = protocolId
  isDeleteModalOpen.value = true
}

function closeDeleteModal() {
  isDeleteModalOpen.value = false
  selectedProtocolId.value = null
}

async function handleDeleteProtocol(protocolId: number) {
  try {
    await deleteProtocolFromBackend(protocolId)
    await loadProtocols()
    closeDeleteModal()
  } catch (error) {
    console.error('Failed to delete protocol:', error)
    const errorMessage = error instanceof Error ? error.message : 'Tundmatu viga'
    alert(`Protokolli kustutamine ebaõnnestus: ${errorMessage}`)
  }
}

function viewProtocol(protocolId: number) {
  router.push(`/protocol-summary/${protocolId}`)
}

function printPdf(protocolId: number) {
  router.push(`/protocolpdf?id=${protocolId}`)
}
</script>
