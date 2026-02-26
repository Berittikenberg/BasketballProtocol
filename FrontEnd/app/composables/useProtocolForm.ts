/**
 * Protocol form composable
 * Handles form state and operations
 */

import { ref, reactive } from 'vue'
import type { ProtocolFormData, FormErrors, TeamKey } from '~/types/protocol'
import { validateProtocolForm, getInGameCount, canAddTeamMember } from '~/utils/protocolValidation'
import { getAllProtocolsFromBackend } from '~/utils/apiClient'

const INITIAL_PROTOCOL_ID = 1
const INITIAL_REFEREE_COUNT = 1
const INITIAL_MEMBER_COUNT = 1

/**
 * Get next protocol number from backend
 */
export async function getNextProtocolNumber(): Promise<number> {
  try {
    const protocols = await getAllProtocolsFromBackend()
    if (protocols.length === 0) {
      return INITIAL_PROTOCOL_ID
    }
    
    // Find the maximum protocol number
    const maxNumber = protocols.reduce((max, protocol) => {
      const num = parseInt(protocol.protocolNumber, 10)
      return isNaN(num) ? max : Math.max(max, num)
    }, 0)
    
    return maxNumber + 1
  } catch (error) {
    console.warn('Failed to load protocols from backend, using default number:', error)
    return INITIAL_PROTOCOL_ID
  }
}

/**
 * Create initial form data
 */
function createInitialFormData(protocolId: number): ProtocolFormData {
  return {
    protocolNumber: protocolId.toString(),
    date: '',
    competition: '',
    time: '',
    headReferee: '',
    venue: '',
    referees: Array(INITIAL_REFEREE_COUNT).fill(''),
    teamA: {
      name: '',
      coach: '',
      showMembers: false,
      members: Array(INITIAL_MEMBER_COUNT).fill(null).map(() => ({
        name: '',
        jerseyNumber: '',
        inGame: true
      }))
    },
    teamB: {
      name: '',
      coach: '',
      showMembers: false,
      members: Array(INITIAL_MEMBER_COUNT).fill(null).map(() => ({
        name: '',
        jerseyNumber: '',
        inGame: true
      }))
    }
  }
}

export function useProtocolForm() {
  const protocolId = ref(INITIAL_PROTOCOL_ID)
  const formData = reactive<ProtocolFormData>(createInitialFormData(protocolId.value))
  const errors = reactive<FormErrors>({})
  
  /**
   * Initialize protocol number from backend
   */
  async function initializeProtocolNumber(): Promise<void> {
    const nextNumber = await getNextProtocolNumber()
    protocolId.value = nextNumber
    formData.protocolNumber = nextNumber.toString()
  }

  /**
   * Add a new referee field
   */
  function addReferee(): void {
    if (formData.referees.length < 2) {
      formData.referees.push('')
    }
  }
  function removeReferee(index: number): void {
    if (formData.referees.length > 1) {
      formData.referees.splice(index, 1)
    }
  }

  /**
   * Add a new team member
   */
  function addTeamMember(teamKey: TeamKey): void {
    const team = formData[teamKey]
    if (canAddTeamMember(team.members.length)) {
      // Check how many players are currently in game
      const inGameCount = getInGameCount(team.members)
      // First 5 players should be in game by default
      const shouldBeInGame = inGameCount < 5
      
      team.members.push({
        name: '',
        jerseyNumber: '',
        inGame: shouldBeInGame
      })
    }
  }

  /**
   * Remove a team member
   */
  function removeTeamMember(teamKey: TeamKey, index: number): void {
    const team = formData[teamKey]
    if (team.members.length > 1) {
      team.members.splice(index, 1)
    }
  }

  /**
   * Get in-game player count for a team
   */
  function getTeamInGameCount(teamKey: TeamKey): number {
    return getInGameCount(formData[teamKey].members)
  }

  /**
   * Validate form and update errors
   */
  function validate(): boolean {
    // Clear previous errors
    // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
    Object.keys(errors).forEach(key => delete errors[key as keyof FormErrors])
    
    const validationErrors = validateProtocolForm(formData)
    Object.assign(errors, validationErrors)
    
    // Check if there are any actual error messages (not just empty objects)
    const hasErrors = Object.keys(validationErrors).some(key => {
      const error = validationErrors[key as keyof FormErrors]
      if (typeof error === 'string') {
        return true // String error exists
      }
      if (typeof error === 'object' && error !== null) {
        // Check if nested object has any string errors
        return Object.values(error).some(val => typeof val === 'string' && val.length > 0)
      }
      return false
    })
    
    return !hasErrors
  }

  /**
   * Reset form to initial state
   */
  function reset(): void {
    Object.assign(formData, createInitialFormData(protocolId.value))
    // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
    Object.keys(errors).forEach(key => delete errors[key as keyof FormErrors])
  }

  /**
   * Check if more referees can be added
   */
  function canAddReferee(): boolean {
    return formData.referees.length < 2
  }

  return {
    protocolId,
    formData,
    errors,
    addReferee,
    removeReferee,
    canAddReferee,
    addTeamMember,
    removeTeamMember,
    getTeamInGameCount,
    validate,
    reset,
    initializeProtocolNumber
  }
}

