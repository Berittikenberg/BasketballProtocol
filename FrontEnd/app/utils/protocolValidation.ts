/**
 * Protocol form validation utilities
 */

import type { ProtocolFormData, FormErrors, TeamKey } from '~/types/protocol'

const MAX_TEAM_MEMBERS = 12
const MAX_PLAYERS_IN_GAME = 5

/**
 * Validate general information fields
 */
function validateGeneralData(formData: ProtocolFormData, errors: FormErrors): boolean {
  let isValid = true

  if (!formData.date?.trim()) {
    errors.date = 'Kuupäev on kohustuslik'
    isValid = false
  } else {
    const selectedDate = new Date(formData.date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    selectedDate.setHours(0, 0, 0, 0)
    
    if (selectedDate < today) {
      errors.date = 'Kuupäev ei saa olla varasem kui tänane kuupäev'
      isValid = false
    }
  }

  if (!formData.competition?.trim()) {
    errors.competition = 'Võistluse nimetus on kohustuslik'
    isValid = false
  }

  if (!formData.time?.trim()) {
    errors.time = 'Aeg on kohustuslik'
    isValid = false
  }

  if (!formData.headReferee?.trim()) {
    errors.headReferee = 'Vanemkohtunik on kohustuslik'
    isValid = false
  }

  if (!formData.venue?.trim()) {
    errors.venue = 'Koht on kohustuslik'
    isValid = false
  }

  if (formData.referees.some(referee => !referee?.trim())) {
    errors.referees = 'Kõik kohtunikud peavad olema täidetud'
    isValid = false
  }

  return isValid
}

/**
 * Validate team data
 */
function validateTeam(teamKey: TeamKey, formData: ProtocolFormData, errors: FormErrors): boolean {
  let isValid = true
  const team = formData[teamKey]
  const teamLabel = teamKey === 'teamA' ? 'Tiim A' : 'Tiim B'
  const teamErrors: { name?: string; coach?: string; members?: string } = {}

  if (!team.name?.trim()) {
    teamErrors.name = `${teamLabel} nimetus on kohustuslik`
    isValid = false
  }

  if (!team.coach?.trim()) {
    teamErrors.coach = `${teamLabel} treener on kohustuslik`
    isValid = false
  }

  if (team.members.some(member => !member.name?.trim() || !member.jerseyNumber?.trim())) {
    teamErrors.members = 'Kõik tiimiliikmete väljad peavad olema täidetud'
    isValid = false
  }

  // Only add team errors object if there are actual errors
  if (Object.keys(teamErrors).length > 0) {
    errors[teamKey] = teamErrors
  }

  return isValid
}

/**
 * Validate entire form
 */
export function validateProtocolForm(formData: ProtocolFormData): FormErrors {
  const errors: FormErrors = {}

  const isGeneralValid = validateGeneralData(formData, errors)
  const isTeamAValid = validateTeam('teamA', formData, errors)
  const isTeamBValid = validateTeam('teamB', formData, errors)

  return errors
}

/**
 * Check if form is valid
 */
export function isFormValid(formData: ProtocolFormData): boolean {
  const errors = validateProtocolForm(formData)
  return Object.keys(errors).length === 0
}

/**
 * Get in-game player count for a team
 */
export function getInGameCount(members: Array<{ inGame: boolean }>): number {
  return members.filter(member => member.inGame).length
}

/**
 * Check if can add more team members
 */
export function canAddTeamMember(membersCount: number): boolean {
  return membersCount < MAX_TEAM_MEMBERS
}

/**
 * Check if can select more in-game players
 */
export function canSelectInGamePlayer(currentInGameCount: number): boolean {
  return currentInGameCount < MAX_PLAYERS_IN_GAME
}

