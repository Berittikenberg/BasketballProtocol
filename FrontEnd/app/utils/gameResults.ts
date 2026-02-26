import { loadProtocol, saveProtocol } from './protocolStorage'
import { updateProtocolInBackend } from './apiClient'
import { usePlayerStore } from '~/stores/players'
import type { ProtocolData } from '~/types/protocol'

export async function saveGameResults(teamAScore: number, teamBScore: number): Promise<void> {
  try {
    const protocol = loadProtocol()
    if (!protocol) {
      console.warn('No protocol found to save game results')
      throw new Error('Protokolli ei leitud')
    }

    if (!protocol.id) {
      console.error('Protocol does not have an ID - cannot save to backend')
      throw new Error('Protokollil puudub ID - ei saa salvestada andmebaasi')
    }

    const playerStore = usePlayerStore()

    // Ehita uus members massiiv, kuhu lisame ka punktide ja vigade ajaloo
    const updatedTeamA = {
      ...protocol.teamA,
      members: (protocol.teamA.members || []).map((member) => {
        const matchingPlayer = playerStore.players.find(
          (p) =>
            p.team === 1 &&
            ((member.jerseyNumber && String(p.number) === String(member.jerseyNumber)) ||
              (!member.jerseyNumber && p.name === member.name))
        )

        return {
          ...member,
          pointsHistory: matchingPlayer?.pointsHistory || [],
          errors: matchingPlayer?.errors || []
        }
      })
    }

    const updatedTeamB = {
      ...protocol.teamB,
      members: (protocol.teamB.members || []).map((member) => {
        const matchingPlayer = playerStore.players.find(
          (p) =>
            p.team === 2 &&
            ((member.jerseyNumber && String(p.number) === String(member.jerseyNumber)) ||
              (!member.jerseyNumber && p.name === member.name))
        )

        return {
          ...member,
          pointsHistory: matchingPlayer?.pointsHistory || [],
          errors: matchingPlayer?.errors || []
        }
      })
    }

    const updatedProtocol: ProtocolData = {
      ...protocol,
      teamA: updatedTeamA,
      teamB: updatedTeamB,
      teamAScore,
      teamBScore,
      gameFinished: true
    }

    await updateProtocolInBackend(protocol.id, updatedProtocol)
    console.log('Game results saved to backend:', { teamAScore, teamBScore })
    
    saveProtocol(updatedProtocol)
    
    console.log('Game results saved:', { teamAScore, teamBScore })
  } catch (error) {
    console.error('Failed to save game results:', error)
    const errorMessage = error instanceof Error ? error.message : 'Tundmatu viga'
    alert(`Mängu tulemuste salvestamine ebaõnnestus: ${errorMessage}`)
    throw error
  }
}

