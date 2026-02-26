<template>
  <div class="flex gap-8 justify-center items-start">

    <div class="max-w-[500px] w-full">
    <!-- Tiim 1 -->
      <TeamColumn
        :name="teamNames.teamA"
        color-class="text-blue-600"
        :points="team1Points"
        :errors="team1Errors"
        :players="team1"
        :team-id="1"
        :on-undo="undoLastAction"
      />
    </div>

    <!-- Vertical Separator -->
    <div class="w-px bg-gray-300 self-stretch"/>

    <div class="max-w-[500px] w-full">
    <!-- Tiim 2 -->
      <TeamColumn
        :name="teamNames.teamB"
        color-class="text-red-600"
        :points="team2Points"
        :errors="team2Errors"
        :players="team2"
        :team-id="2"
        :on-undo="undoLastAction"
      />
    </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { usePlayerStore } from '../stores/players'
import { loadProtocol } from '~/utils/protocolStorage'
import { useGameClock } from '../composables/useGameClock'
import TeamColumn from './TeamColumn.vue'

const store = usePlayerStore()
const clock = useGameClock()

const team1Points = computed(() => store.teamPoints(1))
const team2Points = computed(() => store.teamPoints(2))

const team1Errors = computed(() => store.teamErrorsThisQuarter(1))
const team2Errors = computed(() => store.teamErrorsThisQuarter(2))

const team1 = computed(() => store.players.filter(p => p.team === 1))
const team2 = computed(() => store.players.filter(p => p.team === 2))

// Load team names from protocol data
const protocolData = computed(() => loadProtocol())

const teamNames = computed(() => {
  if (!protocolData.value) {
    return {
      teamA: '',
      teamB: ''
    }
  }
  return {
    teamA: protocolData.value.teamA?.name || '',
    teamB: protocolData.value.teamB?.name || ''
  }
})

function undoLastAction(teamId: number) {
  store.undoLastActionForTeam(teamId)
 }
</script>