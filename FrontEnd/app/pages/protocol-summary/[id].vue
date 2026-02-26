<template>
  <div class="min-h-screen bg-gray-100 py-8">
    <div class="max-w-7xl mx-auto px-4">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex items-center justify-between mb-4">
          <button
            @click="router.push('/protocols')"
            class="text-blue-600 hover:text-blue-900 flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            Tagasi protokollide nimekirja
          </button>
          <button
            @click="printPage"
            class="px-5 py-2.5 text-sm font-bold bg-green-500 text-white rounded-xl hover:bg-green-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Prindi PDF
          </button>
        </div>
        <h1 class="text-3xl font-bold text-center mb-4">{{ gameTitle }}</h1>
        
        <!-- Protocol General Information -->
        <div v-if="protocol" class="bg-white rounded-xl shadow p-6 mb-6">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <p class="text-sm">
                <span class="text-gray-500">Protokolli nr:</span>
                <span class="font-semibold ml-2">{{ protocol.protocolNumber }}</span>
              </p>
            </div>
            <div>
              <p class="text-sm">
                <span class="text-gray-500">Kuupäev:</span>
                <span class="font-semibold ml-2">{{ protocol.date }}</span>
              </p>
            </div>
            <div>
              <p class="text-sm">
                <span class="text-gray-500">Kellaaeg:</span>
                <span class="font-semibold ml-2">{{ protocol.time }}</span>
              </p>
            </div>
            <div>
              <p class="text-sm">
                <span class="text-gray-500">Koht:</span>
                <span class="font-semibold ml-2">{{ protocol.venue }}</span>
              </p>
            </div>
            <div>
              <p class="text-sm">
                <span class="text-gray-500">Peakohtunik:</span>
                <span class="font-semibold ml-2">{{ protocol.headReferee }}</span>
              </p>
            </div>
            <div>
              <p class="text-sm">
                <span class="text-gray-500">Kohtunikud:</span>
                <span class="font-semibold ml-2">{{ formatReferees(protocol.referees) }}</span>
              </p>
            </div>
          </div>
        </div>

        <!-- Score Display -->
        <div v-if="protocol && protocol.teamAScore !== null && protocol.teamAScore !== undefined && protocol.teamBScore !== null && protocol.teamBScore !== undefined" class="mb-6">
          <div class="flex items-center justify-center gap-4">
            <!-- Team A Score -->
            <div 
              class="px-6 py-4 rounded-lg flex items-center gap-6"
              :class="protocol.teamAScore > protocol.teamBScore ? 'bg-green-100 text-green-800' : 'bg-white text-gray-900'"
            >
              <div 
                class="text-3xl font-bold uppercase"
                :class="protocol.teamAScore > protocol.teamBScore ? '' : 'invisible'"
                style="min-width: 8rem;"
              >
                {{ protocol.teamAName }}
              </div>
              <div class="text-4xl font-bold tabular-nums" style="min-width: 3rem; text-align: right;">
                {{ protocol.teamAScore }}
              </div>
            </div>
            <span class="text-4xl font-bold text-gray-900">:</span>
            <!-- Team B Score -->
            <div 
              class="px-6 py-4 rounded-lg flex items-center gap-6"
              :class="protocol.teamBScore > protocol.teamAScore ? 'bg-green-100 text-green-800' : 'bg-white text-gray-900'"
            >
              <div class="text-4xl font-bold tabular-nums" style="min-width: 3rem; text-align: left;">
                {{ protocol.teamBScore }}
              </div>
              <div 
                class="text-3xl font-bold uppercase"
                :class="protocol.teamBScore > protocol.teamAScore ? '' : 'invisible'"
                style="min-width: 8rem;"
              >
                {{ protocol.teamBName }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="isLoading" class="text-center py-8">
        <p>Laadimine...</p>
      </div>

      <div v-else-if="!protocol" class="text-center py-8">
        <p class="text-red-600">Protokolli ei leitud</p>
      </div>

      <div v-else class="space-y-8">
        <!-- Team A Section -->
        <div class="bg-white rounded-xl shadow">
          <h2 class="text-2xl font-bold p-6 border-b border-gray-200">
            {{ protocol.teamAName }}<span v-if="protocol.teamACoach" class="text-lg font-normal"> ({{ protocol.teamACoach }})</span>
          </h2>
          <div>
            <h3 class="text-lg font-semibold px-6 pt-4 pb-2 text-gray-700">Vead</h3>
            <ErrorsTable :players="teamAPlayers" :quarter-starts="quarterStarts" />
          </div>
          
          <!-- Points Section -->
          <div class="border-t border-gray-200 points-section-print">
            <div class="px-6 pt-4 pb-4">
              <h3 class="text-lg font-semibold text-gray-700 mb-2 print:block">Punktid</h3>
              <div class="mt-4">
                <PointsLogTable :players="teamAPlayers" :quarter-starts="quarterStarts" />
              </div>
            </div>
          </div>
        </div>

        <!-- Team B Section -->
        <div class="bg-white rounded-xl shadow">
          <h2 class="text-2xl font-bold p-6 border-b border-gray-200">
            {{ protocol.teamBName }}<span v-if="protocol.teamBCoach" class="text-lg font-normal"> ({{ protocol.teamBCoach }})</span>
          </h2>
          <div>
            <h3 class="text-lg font-semibold px-6 pt-4 pb-2 text-gray-700">Vead</h3>
            <ErrorsTable :players="teamBPlayers" :quarter-starts="quarterStarts" />
          </div>
          
          <!-- Points Section -->
          <div class="border-t border-gray-200 points-section-print">
            <div class="px-6 pt-4 pb-4">
              <h3 class="text-lg font-semibold text-gray-700 mb-2 print:block">Punktid</h3>
              <div class="mt-4">
                <PointsLogTable :players="teamBPlayers" :quarter-starts="quarterStarts" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { computed, ref, onMounted } from 'vue'
import { getProtocolByIdFromBackend, fromProtocolResponse, type ProtocolResponse } from '~/utils/apiClient'
import { usePlayerStore } from '~/stores/players'
import type { Player } from '~/types/player'
import type { ProtocolData, TeamMember } from '~/types/protocol'
import { QUARTER_DURATION_SECONDS } from '~/constants/game'
import { loadProtocol } from '~/utils/protocolStorage'
import ErrorsTable from '~/components/ErrorsTable.vue'
import PointsLogTable from '~/components/PointsLogTable.vue'
import html2pdf from 'html2pdf.js'

const router = useRouter()
const route = useRoute()
const playerStore = usePlayerStore()

const protocol = ref<ProtocolResponse | null>(null)
const isLoading = ref(true)
const quarterStarts = ref<number[]>([])
const useLiveStoreData = ref(false)

const gameTitle = computed(() => {
  if (!protocol.value) return 'Vigade tabel'
  return protocol.value.competition
})

const teamAPlayers = computed(() => {
  const source = useLiveStoreData.value ? playerStore.players : localPlayers.value
  return source.filter(p => p.team === 1).sort((a, b) => a.number - b.number)
})

const teamBPlayers = computed(() => {
  const source = useLiveStoreData.value ? playerStore.players : localPlayers.value
  return source.filter(p => p.team === 2).sort((a, b) => a.number - b.number)
})

function formatReferees(referees: string): string {
  try {
    const parsed = JSON.parse(referees || '[]')
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.join(', ')
    }
    return '-'
  } catch {
    return referees || '-'
  }
}

function printPage() {
  window.print()
}

interface MemberWithHistory extends TeamMember {
  pointsHistory?: { time: number; amount: number }[]
  errors?: { time: number; type?: string }[]
}

const localPlayers = ref<Player[]>([])

function loadPlayersFromProtocolData(protocolData: ProtocolData): Player[] {
  const players: Player[] = []
  let playerId = 1

  // Load Team A players
  if (protocolData.teamA?.members && Array.isArray(protocolData.teamA.members)) {
    protocolData.teamA.members.forEach((member: MemberWithHistory, index: number) => {
      if (member) {
        // Handle jerseyNumber - it can be string or number
        let jerseyNumber = 0
        if (member.jerseyNumber !== null && member.jerseyNumber !== undefined && member.jerseyNumber !== '') {
          const jerseyNumberStr = String(member.jerseyNumber).trim()
          jerseyNumber = parseInt(jerseyNumberStr) || 0
        }
        players.push({
          id: playerId++,
          name: member.name || '',
          number: jerseyNumber,
          code: `A${index + 1}`,
          points: (member.pointsHistory || []).reduce((sum, p) => sum + (p.amount || 0), 0),
          pointsHistory: (member.pointsHistory || []).map((p) => ({
            time: p.time,
            amount: p.amount
          })),
          errors: (member.errors || []).map((e) => ({
            time: e.time,
            type: e.type,
            freeThrows: e.freeThrows
          })),
          team: 1,
          inGame: member.inGame || false
        })
      }
    })
  }

  // Load Team B players
  if (protocolData.teamB?.members && Array.isArray(protocolData.teamB.members)) {
    protocolData.teamB.members.forEach((member: MemberWithHistory, index: number) => {
      if (member) {
        // Handle jerseyNumber - it can be string or number
        let jerseyNumber = 0
        if (member.jerseyNumber !== null && member.jerseyNumber !== undefined && member.jerseyNumber !== '') {
          const jerseyNumberStr = String(member.jerseyNumber).trim()
          jerseyNumber = parseInt(jerseyNumberStr) || 0
        }
        players.push({
          id: playerId++,
          name: member.name || '',
          number: jerseyNumber,
          code: `B${index + 1}`,
          points: (member.pointsHistory || []).reduce((sum, p) => sum + (p.amount || 0), 0),
          pointsHistory: (member.pointsHistory || []).map((p) => ({
            time: p.time,
            amount: p.amount
          })),
          errors: (member.errors || []).map((e) => ({
            time: e.time,
            type: e.type,
            freeThrows: e.freeThrows
          })),
          team: 2,
          inGame: member.inGame || false
        })
      }
    })
  }

  return players.sort((a, b) => {
    if (a.team !== b.team) return a.team - b.team
    if (a.inGame !== b.inGame) return a.inGame ? -1 : 1
    return 0
  })
}

onMounted(async () => {
  const protocolId = parseInt(route.params.id as string)
  if (isNaN(protocolId)) {
    isLoading.value = false
    return
  }

  try {
    // Load protocol from backend by ID
    const protocolData = await getProtocolByIdFromBackend(protocolId)
    if (protocolData) {
      protocol.value = protocolData
      
      // Convert backend response to ProtocolData shape
      const protocolLocal = fromProtocolResponse(protocolData)
      const currentLocal = loadProtocol()

      // Kui see on sama protokoll, mida parasjagu täidetakse,
      // ja store'is on juba jooksvaid andmeid (punktid/vead),
      // kasuta neid, et näha reaalajas muudatusi protokolli lehel.
      const isSameActiveProtocol =
        currentLocal && currentLocal.id && currentLocal.id === protocolLocal.id && protocolLocal.gameFinished !== true

      const hasLiveStoreData = playerStore.players.some(
        (p) => (p.pointsHistory && p.pointsHistory.length > 0) || (p.errors && p.errors.length > 0)
      )

      if (isSameActiveProtocol && hasLiveStoreData) {
        useLiveStoreData.value = true
      } else {
        // Vana või lõpetatud protokoll – ehita mängijad ainult andmebaasi andmete põhjal
        const newPlayersFromProtocol = loadPlayersFromProtocolData(protocolLocal)
        localPlayers.value = newPlayersFromProtocol
        useLiveStoreData.value = false
      }
      
      // Calculate quarter starts.
      // Uus loogika: kui ajad on "mängu aeg" (väikesed väärtused),
      // siis veerandid on lihtsalt 0, Q, 2Q, 3Q.
      // Vana loogika (kui andmebaasis on veel Date.now ajad): arvesta ligikaudselt
      // mängu algus kõige varasemast ajast.
      const playersSource = useLiveStoreData.value ? playerStore.players : localPlayers.value
      const allErrors = playersSource.flatMap(p => p.errors || [])
      const errorTimes = allErrors.map(e => e.time)
      const allPoints = playersSource.flatMap(p => (p.pointsHistory || []).map(ph => ph.time))
      const pointTimes = allPoints

      const quarterDurationMs = QUARTER_DURATION_SECONDS * 1000

      if (errorTimes.length > 0) {
        const maxErrorTime = Math.max(...errorTimes)

        if (maxErrorTime < 1e10) {
          // Uued protokollid: vead on mängu-sisesed millisekundid
          const gameStartTime = 0
          quarterStarts.value = [
            gameStartTime,
            gameStartTime + quarterDurationMs,
            gameStartTime + 2 * quarterDurationMs,
            gameStartTime + 3 * quarterDurationMs,
          ]
        } else {
          // Vana stiil (Date.now): kasuta varaseimat viga või punkti
          const allTimes = [...errorTimes, ...pointTimes]
          const earliestTime = Math.min(...allTimes)
          const gameStartTime = earliestTime
          quarterStarts.value = [
            gameStartTime,
            gameStartTime + quarterDurationMs,
            gameStartTime + 2 * quarterDurationMs,
            gameStartTime + 3 * quarterDurationMs,
          ]
        }
      } else {
        // Kui pole ühtegi punkti ega viga, alusta mänguaeg lihtsalt 0-st
        const gameStartTime = 0
        quarterStarts.value = [
          gameStartTime,
          gameStartTime + quarterDurationMs,
          gameStartTime + 2 * quarterDurationMs,
          gameStartTime + 3 * quarterDurationMs,
        ]
      }
    }
  } catch (error) {
    console.error('Failed to load protocol:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<style scoped>
@media print {
  /* Hide header buttons during print */
  .flex.items-center.justify-between {
    display: none !important;
  }

  /* Ensure tables and content fit on page */
  .bg-gray-100 {
    background: white !important;
  }

  /* Hide shadows and borders that might not print well */
  .shadow {
    box-shadow: none !important;
  }

  /* Ensure text is black for better printing */
  * {
    color: black !important;
  }

  /* Force points tables to always be visible during printing */
  .points-table-print {
    display: block !important;
  }

  /* Add separator line between errors and points sections */
  .points-section-print {
    border-top: 2px solid black !important;
    margin-top: 20px !important;
    padding-top: 20px !important;
  }
}
</style>

