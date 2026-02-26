import { ref, computed, onUnmounted, watch } from 'vue'
import { useTimeout } from './useTimeout'
import { usePlayerStore } from '../stores/players'
import { QUARTER_DURATION_SECONDS, OVERTIME_DURATION_SECONDS } from '../constants/game'
import type { PeriodType } from '../types/game'
import { saveGameResults } from '../utils/gameResults'

//teen ümber sinlgeton composable'i

// Hoia üksainus instants kogu rakenduse jaoks
let instance: ReturnType<typeof createGameClock> | null = null

function createGameClock() {
    // Timeout nupp keelatud: poolaeg, mäng läbi, veerandite vahe, 4. veerandi lõpp, lisaaja algus
    const isTimeoutDisabled = computed(() => {
      const isAfterFourthQuarter = periodType.value === 'quarter' && quarter.value === 4 && time.value === 0 && !isGameOver.value
      const isOvertimeStart = periodType.value === 'overtime' && intervalId.value === null && time.value === OVERTIME_DURATION_SECONDS && !isGameOver.value && !isRunning.value
      return isHalftime.value || isGameOver.value || showQuarterChange.value || (intervalId.value === null && time.value === QUARTER_DURATION_SECONDS && !isRunning.value) || isAfterFourthQuarter || isOvertimeStart
    })
  const store = usePlayerStore()

  const time = ref(QUARTER_DURATION_SECONDS)
  const quarter = ref(1)
  const intervalId = ref<number | null>(null)
  const gameElapsedMs = ref(0)
  const periodType = ref<PeriodType>('quarter')
  const isGameOver = ref(false)
  const isHalftime = ref(false)
  const isRunning = ref(false)

  const showQuarterChange = ref(false)
  const quarterChangeMessage = ref('')
  let quarterNoticeTimeout: ReturnType<typeof setTimeout> | null = null

  const timeout = useTimeout()
  
  const isBetweenQuarters = computed(() => {
    return (
      showQuarterChange.value ||
      (
        intervalId.value === null &&
        !isHalftime.value &&
        !isGameOver.value &&
        time.value === QUARTER_DURATION_SECONDS &&
        !isRunning.value 
      )
    )
  })

  function startTimer() {
    if (timeout.isTimeoutActive.value || isGameOver.value || isHalftime.value) return

    // Manual start for overtime: initialize on first start during OT (no toast)
    if (periodType.value === 'overtime' && time.value === 0) {
      time.value = OVERTIME_DURATION_SECONDS
      store.startOvertime()
      resetQuarterNotice()
    }

    if (intervalId.value === null) {
      isRunning.value = true 
      intervalId.value = setInterval(() => {
        if (time.value > 0) {
          time.value--
          gameElapsedMs.value += 1000
          return
        } 
      
        stopTimer()

        // Handle end of period
        if (periodType.value === 'quarter' && quarter.value < 4) {
            quarter.value++
            time.value = QUARTER_DURATION_SECONDS
            store.startNewQuarter()
            resetQuarterNotice()
            
        // Check for halftime after quarter 2
        if (quarter.value === 3) {
              isHalftime.value = true
              stopTimer()
          }
        } 
        else if (periodType.value === 'quarter' && quarter.value === 4) {
            // End of 4th quarter: decide game over or overtime
            const team1 = store.teamPoints(1)
            const team2 = store.teamPoints(2)
            time.value = 0
            if (team1 !== team2) {
              isGameOver.value = true
              showQuarterChange.value = true
              quarterChangeMessage.value = 'Mäng läbi'
              resetQuarterNotice()
              // Save game results
              saveGameResults(team1, team2)
            } 
            else {
              periodType.value = 'overtime'
              // Switch to overtime and set time to 5:00 immediately
              time.value = OVERTIME_DURATION_SECONDS
              store.startOvertime()
              resetQuarterNotice()
            }
          } else if (periodType.value === 'overtime') {
            // Overtime ended; game ends regardless of score per current scope
            const team1 = store.teamPoints(1)
            const team2 = store.teamPoints(2)
            time.value = 0
            isGameOver.value = true
            resetQuarterNotice('Mäng läbi')
            // Save game results
            saveGameResults(team1, team2)
          }
      }, 1000)
    }
  }

  function stopTimer() {
    if (intervalId.value !== null) {
      clearInterval(intervalId.value)
      intervalId.value = null
    }
    isRunning.value = false
  }

  watch(timeout.isTimeoutActive, (isActive) => {
    if (isActive) stopTimer() // Peata mänguaeg kui timeout algab
    // Timeout lõppedes ei jätka mängu automaatselt - vajab manuaalset START nupu vajutamist
  })

  const formattedTime = computed(() => {
    const minutes = Math.floor(time.value / 60).toString().padStart(2, '0')
    const seconds = (time.value % 60).toString().padStart(2, '0')
    return `${minutes}:${seconds}`
  })

  onUnmounted(() => {
    stopTimer()
    resetQuarterNotice()
  })

  function resumeFromHalftime() {
    isHalftime.value = false
    // Continue with quarter 3
  }

  function resetQuarterNotice(message = '') {
    showQuarterChange.value = !!message
    quarterChangeMessage.value = message
    if (quarterNoticeTimeout) {
      clearTimeout(quarterNoticeTimeout)
      quarterNoticeTimeout = null
    }
  }

  return {
    time,
    quarter,
    periodType,
    isGameOver,
    isHalftime,
    showQuarterChange,
    quarterChangeMessage,
    intervalId,
    isRunning,
    formattedTime,
    startTimer,
    stopTimer,
    resumeFromHalftime,
    timeout,
    isBetweenQuarters,
    isTimeoutDisabled,
      gameElapsedMs,
  }
}

export function useGameClock() {
  if (!instance) {
    instance = createGameClock()
  }
  return instance
}