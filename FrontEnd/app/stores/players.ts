import { defineStore } from 'pinia'
import type { Player } from '~/types/player'
import { useGameClock } from '../composables/useGameClock'
import type { GameAction } from '~/types/game'
import { loadProtocol } from '~/utils/protocolStorage'

/**
 * Load players from protocol data
 */
function loadPlayersFromProtocol(): Player[] {
  const protocolData = loadProtocol()
  if (!protocolData) {
    return []
  }
  const players: Player[] = []
  let playerId = 1

  // Load Team A players
  if (protocolData.teamA?.members && Array.isArray(protocolData.teamA.members)) {
    protocolData.teamA.members.forEach((member, index: number) => {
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
          points: 0,
          pointsHistory: [],
          errors: [],
          team: 1,
          inGame: member.inGame || false
        })
      }
    })
  }

  // Load Team B players
  if (protocolData.teamB?.members && Array.isArray(protocolData.teamB.members)) {
    protocolData.teamB.members.forEach((member, index: number) => {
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
          points: 0,
          pointsHistory: [],
          errors: [],
          team: 2,
          inGame: member.inGame || false
        })
      }
    })
  }

  // Sort players: inGame players first, then by team
  return players.sort((a, b) => {
    if (a.team !== b.team) return a.team - b.team
    if (a.inGame !== b.inGame) return a.inGame ? -1 : 1
    return 0
  })
}

export const usePlayerStore = defineStore('player', {
  state: () => ({
    players: loadPlayersFromProtocol() as Player[],

    // Käimasoleva veerandi algusaeg – selle põhjal filtreeritakse vead
    quarterStartTime: 0,

    lastAction: {
      team1: null as GameAction | null,
      team2: null as GameAction | null,
    },

    removedPlayers: [] as number[], // mängija ID-d, kellel on 5 viga
    
    // Modaali reserveerimised
    reservedModalActions: new Set<string>(),
    
    // Timer kontrolli möödaminek
    _skipTimerCheck: false,
    // Mängusisene aeg (vigade ja punktide logi jaoks)
    _reservationTime: null as number | null,
  }),

  getters: {
    teamPoints: (state) => (teamId: number) =>
      state.players
        .filter((p) => p.team === teamId)
        .reduce((sum, p) => sum + p.points, 0),

    activePlayersCount: (state) => (teamId: number) =>
      state.players
        .filter((p) => p.team === teamId && p.inGame).length,

    canAddPlayerToGame: (state) => (teamId: number) =>
      state.players
        .filter((p) => p.team === teamId && p.inGame).length < 5,

    teamErrorsThisQuarter: (state) => (teamId: number) => {
      const errorCount = state.players
        .filter((p) => p.team === teamId)
        .reduce((sum, p) => sum + (p.errors?.length || 0), 0)

      return Math.min(errorCount, 5)
    },

    canUndoActionForTeam: (state) => (teamId: number) => {
      const teamKey = teamId === 1 ? 'team1' : 'team2'
      return state.lastAction[teamKey] !== null
    },

    isRemoved: (state) => (playerId: number) => {
      return state.removedPlayers.includes(playerId)
    }
  },

  actions: {
    // Lisa punkte mängijale ainult siis, kui kell käib ja mängija on mängus
    addPoints(id: number, amount: number) {
      const { isRunning, isGameOver, gameElapsedMs } = useGameClock()
      if (!this._skipTimerCheck && (!isRunning.value || isGameOver.value)) return
      const player = this.findPlayer(id)
      if (player && player.inGame) {
        player.points += amount
        // Kasuta reserveerimise aega kui see on olemas (mängu-sisene aeg)
        const pointTime = this._reservationTime ?? gameElapsedMs.value
        // Salvesta punktide ajalugu
        player.pointsHistory.push({ time: pointTime, amount })
        const teamKey = player.team === 1 ? 'team1' : 'team2'
        this.lastAction[teamKey] = {
          playerId: id,
          type: 'points',
          amount,
          timestamp: pointTime,
        }
      }
    },

    
    initFromProtocolClient() {
      // ainult brauseris
      if (typeof window === 'undefined') return

      const protocol = loadProtocol()
      if (!protocol) {
        this.players = []
        return
      }

      const existingByCode = new Map<string, Player>()
        this.players.forEach(p => existingByCode.set(p.code, p))

      const players: Player[] = []
      let playerId = 1

      // Team A
      if (protocol.teamA?.members && Array.isArray(protocol.teamA.members)) {
        protocol.teamA.members.forEach((member: any, index: number) => {
          if (!member) return
          let jerseyNumber = 0
          if (member.jerseyNumber !== null && member.jerseyNumber !== undefined && member.jerseyNumber !== '') {
            const s = String(member.jerseyNumber).trim()
            jerseyNumber = parseInt(s, 10) || 0
          }
          
          const code = `A${index + 1}`
          const existing = existingByCode.get(code)
                    
          players.push({
                  id: existing?.id ?? playerId++,
                  name: member.name || existing?.name || '',
                  number: jerseyNumber,
                  code,
                  points: existing?.points ?? 0,           // säilitame punktid
                  pointsHistory: existing?.pointsHistory ?? [],
                  errors: existing?.errors ?? [],         // säilitame vead
                  team: 1,
                  inGame: member.inGame ?? existing?.inGame ?? false
                })

        })
      }

      // Team B
      
      if (protocol.teamB?.members && Array.isArray(protocol.teamB.members)) {
          protocol.teamB.members.forEach((member: any, index: number) => {
            if (!member) return
            let jerseyNumber = 0
            if (member.jerseyNumber !== null && member.jerseyNumber !== undefined && member.jerseyNumber !== '') {
              const s = String(member.jerseyNumber).trim()
              jerseyNumber = parseInt(s, 10) || 0
            }
          
        const code = `B${index + 1}`
        const existing = existingByCode.get(code)

        players.push({
                id: existing?.id ?? playerId++,
                name: member.name || existing?.name || '',
                number: jerseyNumber,
                code,
                points: existing?.points ?? 0,           // säilitame punktid
                pointsHistory: existing?.pointsHistory ?? [],
                errors: existing?.errors ?? [],         // säilitame vead
                team: 2,
                inGame: member.inGame ?? existing?.inGame ?? false
                  })
        })
      }

      // sort – tiim, mängus olemine, number
      this.players = players.sort((a, b) => {
        if (a.team !== b.team) return a.team - b.team
        if (a.inGame !== b.inGame) return a.inGame ? -1 : 1
        return (a.number ?? 0) - (b.number ?? 0)
      })
    },

    addError(id: number, type?: string, freeThrows?: number) {
      const { isGameOver, gameElapsedMs } = useGameClock()
      if (isGameOver.value) return

      const player = this.findPlayer(id)
      if (!player || !player.inGame) return

      // Kasuta reserveerimise aega kui see on olemas, vastasel juhul praegune mängu aeg
      const errorTime = this._reservationTime ?? gameElapsedMs.value
      const error = { time: errorTime, type, freeThrows }
      player.errors.push(error)
      this.checkRemoval(id)

      const teamKey = player.team === 1 ? 'team1' : 'team2'
      this.lastAction[teamKey] = {
        playerId: id,
        type: 'error',
        amount: 0,
        timestamp: error.time,
      }
    },

    // Uue veerandi algus – nulli veerandi algusaeg
    startNewQuarter() {
      this.resetQuarterStartTime()
    },

    // Lisaaeg algab –> nulli veerandi algusaeg, individuaalsed vead jäävad alles
    startOvertime() {
      this.resetQuarterStartTime()
    },

    // Mängu lõpp – placeholder
    endGame() {},

    addFreeThrows(playerId: number, count: number) {
      const { isRunning, isGameOver, gameElapsedMs } = useGameClock()
      if (!isRunning.value || isGameOver.value) return
      const player = this.findPlayer(playerId)
      if (player && player.inGame) {
        player.points += count
        // Kasuta reserveerimise aega kui see on olemas (mängu-sisene aeg)
        const pointTime = this._reservationTime ?? gameElapsedMs.value
        // Salvesta punktide ajalugu
        player.pointsHistory.push({ time: pointTime, amount: count })
        const teamKey = player.team === 1 ? 'team1' : 'team2'
        this.lastAction[teamKey] = {
          playerId,
          type: 'points',
          amount: count,
          timestamp: pointTime
        }
      }
    },

    // Helperid
    resetQuarterStartTime() {
      const { gameElapsedMs } = useGameClock()
      this.quarterStartTime = gameElapsedMs.value
    },

    findPlayer(id: number) {
      return this.players.find((p) => p.id === id)
    },

    undoLastActionForTeam(teamId: number) {
      const { isGameOver } = useGameClock()
      if (isGameOver.value) return
      
      const teamKey = teamId === 1 ? 'team1' : 'team2'
      const action = this.lastAction[teamKey]

      if (action) {
        const player = this.players.find((p) => p.id === action.playerId)
        if (player) {
          if (action.type === 'points') {
            player.points -= action.amount
            // Eemalda viimane punktide ajaloo kirje
            const lastPointIndex = player.pointsHistory.findIndex(
              (point) => point.time === action.timestamp && point.amount === action.amount
            )
            if (lastPointIndex !== -1) {
              player.pointsHistory.splice(lastPointIndex, 1)
            }
          } else if (action.type === 'error') {
            const lastErrorIndex = player.errors.findIndex(
              (error) => error.time === action.timestamp
            )
            if (lastErrorIndex !== -1) {
              player.errors.splice(lastErrorIndex, 1)
              // Kui mängijal on nüüd alla 5 viga, eemalda ta removedPlayers-ist
              if (player.errors.length < 5 && this.removedPlayers.includes(player.id)) {
                this.removedPlayers = this.removedPlayers.filter(id => id !== player.id)
              }
            }
          }
          this.lastAction[teamKey] = null
        }
      }
    },

    checkRemoval(playerId: number) {
      /* const player = this.findPlayer(playerId)
      if (player && player.errors.length >= 5 && !this.removedPlayers.includes(playerId)) {
        this.removedPlayers.push(playerId)
      } */

      const player = this.findPlayer(playerId)
      if (!player) return

      const personalErrorsThisQuarter = (player.errors || []).length
      
      const types = (player.errors || []).map(e => e.type).filter(Boolean)
      const tCount = types.filter(t => t === 'I').length
      const uCount = types.filter(t => t === 'U').length
      const tuDisqualification = (tCount >= 2) || (uCount >= 2) || (tCount >= 1 && uCount >= 1)

      if ((personalErrorsThisQuarter >= 5 || tuDisqualification) && !this.removedPlayers.includes(playerId)) {
        this.removedPlayers.push(playerId)
      }
    },

    // Vaheta mängijat mängus/väljas
    togglePlayerInGame(playerId: number): boolean {
      const player = this.findPlayer(playerId)
      if (!player) return false
      const teamId = player.team
      const activeCount = this.activePlayersCount(teamId)
      if (player.inGame) {
        player.inGame = false
        return true
      }
      if (!player.inGame) {
        if (activeCount >= 5) return false 
        player.inGame = true
        return true
      }
      return false
    },

    reserveModalAction(): string | null {
      const { isGameOver, gameElapsedMs } = useGameClock()
      if (isGameOver.value) return null

      const actionId = `action_${gameElapsedMs.value}_${Math.random()}`
      this.reservedModalActions.add(actionId)
      this._reservationTime = gameElapsedMs.value
      return actionId
    },

    executeReservedModalAction(actionId: string, callback: () => void) {
      if (!this.reservedModalActions.has(actionId)) return

      this.reservedModalActions.delete(actionId)
      callback()
      this._reservationTime = null
    },

    /**
     * Reload players from protocol data
     * Call this when protocol changes
     */
    reloadPlayers() {
      this.players = loadPlayersFromProtocol()
      this.quarterStartTime = 0
      this.lastAction = {
        team1: null,
        team2: null
      }
      this.removedPlayers = []
      this.reservedModalActions.clear()
      this._reservationTime = null
    }
  },
})