/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { getVehicleById } from '@/data/vehicles'
import { useLocalStorage } from '@/hooks/useLocalStorage'

const STORAGE_KEY = 'vertice:compare:v1'
export const MAX_COMPARE = 3

type ToggleResult = 'added' | 'removed' | 'full'

interface CompareContextValue {
  ids: string[]
  count: number
  isFull: boolean
  has: (id: string) => boolean
  toggle: (id: string) => ToggleResult
  remove: (id: string) => void
  clear: () => void
}

const CompareContext = createContext<CompareContextValue | null>(null)

export function CompareProvider({ children }: { children: ReactNode }) {
  const [storedIds, setStoredIds] = useLocalStorage<string[]>(STORAGE_KEY, [])

  const ids = useMemo(
    () =>
      storedIds
        .filter((id, index) => storedIds.indexOf(id) === index && Boolean(getVehicleById(id)))
        .slice(0, MAX_COMPARE),
    [storedIds],
  )

  const toggle = useCallback(
    (id: string): ToggleResult => {
      if (ids.includes(id)) {
        setStoredIds((previous) => previous.filter((item) => item !== id))
        return 'removed'
      }
      if (ids.length >= MAX_COMPARE) return 'full'
      setStoredIds((previous) => [...previous, id])
      return 'added'
    },
    [ids, setStoredIds],
  )

  const remove = useCallback(
    (id: string) => setStoredIds((previous) => previous.filter((item) => item !== id)),
    [setStoredIds],
  )

  const clear = useCallback(() => setStoredIds([]), [setStoredIds])
  const has = useCallback((id: string) => ids.includes(id), [ids])

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      isFull: ids.length >= MAX_COMPARE,
      has,
      toggle,
      remove,
      clear,
    }),
    [ids, has, toggle, remove, clear],
  )

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

export function useCompare(): CompareContextValue {
  const context = useContext(CompareContext)
  if (!context) {
    throw new Error('useCompare precisa ser usado dentro de CompareProvider')
  }
  return context
}
