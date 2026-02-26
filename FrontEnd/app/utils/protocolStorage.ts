/**
 * Protocol storage utilities
 * Handles localStorage operations for protocol data
 */

import type { ProtocolData } from '~/types/protocol'

const PROTOCOL_STORAGE_KEY = 'currentProtocol'
const PROTOCOL_CREATED_KEY = 'protocolCreated'

/**
 * Save protocol data to localStorage
 */
export function saveProtocol(protocolData: ProtocolData): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem(PROTOCOL_STORAGE_KEY, JSON.stringify(protocolData))
  localStorage.setItem(PROTOCOL_CREATED_KEY, 'true')
}

/**
 * Load protocol data from localStorage
 */
export function loadProtocol(): ProtocolData | null {
  if (typeof window === 'undefined') return null
  
  const stored = localStorage.getItem(PROTOCOL_STORAGE_KEY)
  if (!stored) return null
  
  try {
    return JSON.parse(stored) as ProtocolData
  } catch {
    return null
  }
}

/**
 * Check if protocol is created
 */
export function isProtocolCreated(): boolean {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(PROTOCOL_CREATED_KEY) === 'true'
}

/**
 * Clear protocol data from localStorage
 */
export function clearProtocol(): void {
  if (typeof window === 'undefined') return
  
  localStorage.removeItem(PROTOCOL_STORAGE_KEY)
  localStorage.removeItem(PROTOCOL_CREATED_KEY)
}

