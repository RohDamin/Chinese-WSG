import { useContext } from 'react'
import { AppDataContext } from '../context/appDataContextObject'

export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) {
    throw new Error('useAppData는 AppDataProvider 내부에서만 사용 가능합니다.')
  }

  return ctx
}
