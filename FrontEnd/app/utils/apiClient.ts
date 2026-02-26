/**
 * API Client for backend communication
 * Baasi-URL tuleb Nuxt runtimeConfigist (public.protocolsApiUrl).
 */

/* eslint-disable @typescript-eslint/no-explicit-any */


const getApiBaseUrl = () => {
  const config = useRuntimeConfig()
  if (!config.public.protocolsApiUrl) {
    throw new Error("protocolsApiUrl is not defined in runtimeConfig")
  }
  return (config.public.protocolsApiUrl as string).replace(/\/+$/, "") // eemaldab üleliigsed kaldkriipsud
}


export interface ProtocolDto {
  protocolNumber: string
  date: string
  competition: string
  time: string
  headReferee: string
  venue: string
  referees: string[]
  teamA: {
    name: string
    coach: string
    members: Array<{
      name: string
      jerseyNumber: string
      inGame: boolean
      pointsHistory?: Array<{ time: number; amount: number }>
    errors?: Array<{ time: number; type?: string; freeThrows?: number }>
    }>
  }
  teamB: {
    name: string
    coach: string
    members: Array<{
      name: string
      jerseyNumber: string
      inGame: boolean
      pointsHistory?: Array<{ time: number; amount: number }>
    errors?: Array<{ time: number; type?: string; freeThrows?: number }>
    }>
  }
  teamAScore?: number
  teamBScore?: number
  gameFinished?: boolean
}

export interface ProtocolResponse {
  id: number
  protocolNumber: string
  date: string
  competition: string
  time: string
  headReferee: string
  venue: string
  referees: string
  teamAName: string
  teamACoach: string
  teamAMembers: string
  teamBName: string
  teamBCoach: string
  teamBMembers: string
  teamAScore?: number
  teamBScore?: number
  gameFinished?: boolean
  createdAt: string
}

/**
 * Convert ProtocolData to ProtocolDto
 */
function toProtocolDto(protocolData: any): ProtocolDto {
  return {
    protocolNumber: protocolData.protocolNumber,
    date: protocolData.date,
    competition: protocolData.competition,
    time: protocolData.time,
    headReferee: protocolData.headReferee,
    venue: protocolData.venue,
    referees: protocolData.referees || [],
    teamA: {
      name: protocolData.teamA.name,
      coach: protocolData.teamA.coach,
      members: (protocolData.teamA.members || []).map((m: any) => ({
        name: m.name,
        jerseyNumber: m.jerseyNumber,
        inGame: m.inGame || false,
        pointsHistory: m.pointsHistory || [],
        errors: m.errors || []
      }))
    },
    teamB: {
      name: protocolData.teamB.name,
      coach: protocolData.teamB.coach,
      members: (protocolData.teamB.members || []).map((m: any) => ({
        name: m.name,
        jerseyNumber: m.jerseyNumber,
        inGame: m.inGame || false,
        pointsHistory: m.pointsHistory || [],
        errors: m.errors || []
      }))
    },
    teamAScore: protocolData.teamAScore,
    teamBScore: protocolData.teamBScore,
    gameFinished: protocolData.gameFinished
  }
}

/**
 * Convert ProtocolResponse to ProtocolData
 */
export function fromProtocolResponse(response: ProtocolResponse): any {
  // Parse team members and normalize field names (backend uses PascalCase, frontend uses camelCase)
  const parseTeamMembers = (membersJson: string) => {
    const members = JSON.parse(membersJson || '[]')
    return members.map((m: any) => ({
      name: m.Name || m.name || '',
      jerseyNumber: m.JerseyNumber !== undefined ? String(m.JerseyNumber || m.jerseyNumber || '') : (m.jerseyNumber !== undefined ? String(m.jerseyNumber) : ''),
            inGame: m.InGame !== undefined ? m.InGame : (m.inGame !== undefined ? m.inGame : false),
      pointsHistory: (m.PointsHistory || m.pointsHistory || []).map((p: any) => ({
        time: p.Time ?? p.time,
        amount: p.Amount ?? p.amount
      })),
      errors: (m.Errors || m.errors || []).map((e: any) => ({
        time: e.Time ?? e.time,
        type: e.Type ?? e.type,
        freeThrows: e.FreeThrows ?? e.freeThrows
        }))
    }))
  }

  return {
    id: response.id,
    protocolNumber: response.protocolNumber,
    date: response.date,
    competition: response.competition,
    time: response.time,
    headReferee: response.headReferee,
    venue: response.venue,
    referees: JSON.parse(response.referees || '[]'),
    teamA: {
      name: response.teamAName,
      coach: response.teamACoach,
      members: parseTeamMembers(response.teamAMembers)
    },
    teamB: {
      name: response.teamBName,
      coach: response.teamBCoach,
      members: parseTeamMembers(response.teamBMembers)
    },
    teamAScore: response.teamAScore,
    teamBScore: response.teamBScore,
    gameFinished: response.gameFinished,
    createdAt: response.createdAt
  }
}

/**
 * Save protocol to backend (requires auth)
 */
export async function saveProtocolToBackend(protocolData: any): Promise<ProtocolResponse> {
  try {
    const dto = toProtocolDto(protocolData)
    const auth = useAuth()
    return await auth.fetchWithToken<ProtocolResponse>('protocols', {
      method: 'POST',
      body: dto
    })
  } catch (error) {
    console.error('Error saving protocol to backend:', error)
    if (error instanceof TypeError && (error as Error).message.includes('fetch')) {
      throw new Error('Ei saanud ühendust backend\'iga. Palun kontrolli, kas backend töötab.')
    }
    throw error
  }
}

/**
 * Update protocol in backend (requires auth)
 */
export async function updateProtocolInBackend(id: number, protocolData: any): Promise<void> {
  try {
    const dto = toProtocolDto(protocolData)
    const auth = useAuth()
    await auth.fetchWithToken<void>(`protocols/${id}`, {
      method: 'PUT',
      body: dto
    })
  } catch (error) {
    console.error('Error updating protocol in backend:', error)
    throw error
  }
}

/**
 * Get all protocols from backend (requires auth)
 */
export async function getAllProtocolsFromBackend(): Promise<ProtocolResponse[]> {
  try {
    const auth = useAuth()
    return await auth.fetchWithToken<ProtocolResponse[]>('protocols')
  } catch (error) {
    console.error('Error fetching protocols from backend:', error)
    throw error
  }
}

/**
 * Get protocol by ID from backend (requires auth)
 */
export async function getProtocolByIdFromBackend(id: number): Promise<ProtocolResponse | null> {
  try {
    const auth = useAuth()
    return await auth.fetchWithToken<ProtocolResponse | null>(`protocols/${id}`)
  } catch (error: any) {
    // Kui backend tagastab 404, käsitle seda kui "ei leitud"
    if (error?.status === 404) {
      return null
    }
    console.error('Error fetching protocol from backend:', error)
    throw error
  }
}

/**
 * Delete protocol from backend (requires auth)
 */
export async function deleteProtocolFromBackend(id: number): Promise<void> {
  try {
    const auth = useAuth()
    await auth.fetchWithToken<void>(`protocols/${id}`, {
      method: 'DELETE'
    })
  } catch (error) {
    console.error('Error deleting protocol from backend:', error)
    throw error
  }
}

