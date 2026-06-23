import { useEffect, useMemo, useState } from 'react'
import { fetchLearningData } from '../lib/sheets'
import { sortByCatalogIdDesc } from '../utils/sort'
import { AppDataContext } from './appDataContextObject'

const modePathByType = {
  단어: 'word',
  문장: 'sentence',
  문법: 'grammar',
}

const sortByOrder = (rows) =>
  [...rows].sort((a, b) => Number(a.순서 ?? 0) - Number(b.순서 ?? 0))

export function AppDataProvider({ children }) {
  const [data, setData] = useState({
    catalog: [],
    words: [],
    sentences: [],
    grammar: [],
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true

    const load = async () => {
      try {
        setLoading(true)
        const next = await fetchLearningData()
        if (!mounted) return
        setData({
          ...next,
          catalog: sortByCatalogIdDesc(next.catalog),
        })
        setError('')
      } catch (err) {
        if (!mounted) return
        setError(err instanceof Error ? err.message : '데이터 로딩 실패')
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [])

  const value = useMemo(() => {
    const getCatalogById = (id) => data.catalog.find((row) => row.id === id)

    const getWordsByCatalogId = (id) =>
      sortByOrder(data.words.filter((row) => row.목차_id === id))

    const getSentencesByCatalogId = (id) =>
      data.sentences.filter((row) => row.목차_id === id)

    const getGrammarByCatalogId = (id) =>
      data.grammar.filter((row) => row.목차_id === id)

    const resolveModePath = (type) => modePathByType[type] ?? 'word'

    return {
      ...data,
      loading,
      error,
      reloadHint: '시트 공개 상태 및 컬럼명을 확인해주세요.',
      getCatalogById,
      getWordsByCatalogId,
      getSentencesByCatalogId,
      getGrammarByCatalogId,
      resolveModePath,
    }
  }, [data, loading, error])

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  )
}
