export type PeriodType = 'quarter' | 'halftime' | 'short_break' | 'overtime'

export type GameAction = {
  playerId: number
  type: 'points' | 'error'
  amount: number        // punktide jaoks
  errorType?: string    // vigade jaoks
  timestamp: number
}