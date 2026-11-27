/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'

const STORAGE_KEY = 'vertice:favorites:v1'

interface FavoritesContextValue {
  ids: string[]
  count: number
  has: (id: string) => boolean
  toggle: (id: string) => void
  remove: (id: string) => void
  clear: () => void
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<string[]>(STORAGE_KEY, [])

  const toggle = useCallback(
    (id: string) => {
      setIds((previous) =>
        previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
      )
    },
    [setIds],
  )

  const remove = useCallback(
    (id: string) => {
      setIds((previous) => previous.filter((item) => item !== id))
    },
    [setIds],
  )

  const clear = useCallback(() => setIds([]), [setIds])

  const has = useCallback((id: string) => ids.includes(id), [ids])

  const value = useMemo(
    () => ({ ids, count: ids.length, has, toggle, remove, clear }),
    [ids, has, toggle, remove, clear],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites precisa ser usado dentro de FavoritesProvider')
  }
  return context
}
