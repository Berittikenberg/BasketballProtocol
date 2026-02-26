export interface TeamMember {
  name: string
  jerseyNumber: string
  inGame: boolean
  pointsHistory?: { time: number; amount: number }[]
  errors?: { time: number; type?: string; freeThrows?: number }[]
}

export interface Team {
  name: string
  coach: string
  showMembers: boolean
  members: TeamMember[]
}

export interface ProtocolFormData {
  protocolNumber: string
  date: string
  competition: string
  time: string
  headReferee: string
  venue: string
  referees: string[]
  teamA: Team
  teamB: Team
}

export interface ProtocolData extends ProtocolFormData {
  id: number
  createdAt: string
  teamAScore?: number
  teamBScore?: number
  gameFinished?: boolean
}

export interface FormErrors {
  date?: string
  competition?: string
  time?: string
  headReferee?: string
  venue?: string
  referees?: string
  teamA?: {
    name?: string
    coach?: string
    members?: string
  }
  teamB?: {
    name?: string
    coach?: string
    members?: string
  }
}

export type TeamKey = 'teamA' | 'teamB'

