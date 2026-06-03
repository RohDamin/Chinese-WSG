import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageShell from '../components/common/PageShell'
import StatusView from '../components/common/StatusView'
import ToggleButton from '../components/common/ToggleButton'
import { useAppData } from '../hooks/useAppData'

const FILTERS = [
  { key: 'all', label: '전체' },
  { key: '단어', label: '단어만' },
  { key: '문장', label: '문장만' },
  { key: '문법', label: '문법만' },
]

const STUDY_DATE_TAG_COLORS = [
  'bg-slate-100 text-slate-700',
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
  'bg-orange-100 text-orange-700',
]

function parseStudyDates(value) {
  return String(value ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function DashboardPage() {
  const [filter, setFilter] = useState('all')
  const navigate = useNavigate()
  const { catalog, loading, error, resolveModePath, reloadHint } = useAppData()

  const filteredCatalog = useMemo(() => {
    if (filter === 'all') return catalog
    return catalog.filter((row) => row.유형 === filter)
  }, [catalog, filter])

  const content =
    filteredCatalog.length > 0 ? (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full table-fixed text-left text-sm">
          <colgroup>
            <col className="w-16" />
            <col className="w-28" />
            <col className="w-48" />
            <col className="w-72" />
            <col className="w-32" />
            <col className="w-56" />
            <col className="w-24" />
          </colgroup>
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">No</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">유형</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">이름</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">설명</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">생성일</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">공부일</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide">공부횟수</th>
            </tr>
          </thead>
          <tbody>
            {filteredCatalog.map((row, index) => {
              const studyDates = parseStudyDates(row.공부일)
              const studyCount = Number(row.공부횟수 ?? 0) || 0

              return (
                <tr
                  key={row.id}
                  className="cursor-pointer border-t border-slate-100 transition hover:bg-blue-50"
                  onClick={() => navigate(`/${resolveModePath(row.유형)}/${row.id}`)}
                >
                  <td className="px-4 py-3 align-top text-sm text-slate-500">{index + 1}</td>
                  <td className="px-4 py-3 align-top text-sm font-semibold text-slate-700">
                    {row.유형}
                  </td>
                  <td className="truncate px-4 py-3 align-top text-sm font-semibold text-slate-900">
                    {row.이름}
                  </td>
                  <td className="truncate px-4 py-3 align-top text-sm text-slate-600">
                    {row.설명}
                  </td>
                  <td className="px-4 py-3 align-top text-sm text-slate-500">{row.생성일}</td>
                  <td className="px-4 py-3 align-top">
                    {studyDates.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {studyDates.map((date, dateIndex) => (
                          <span
                            key={`${row.id}-study-${date}-${dateIndex}`}
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              STUDY_DATE_TAG_COLORS[
                                dateIndex % STUDY_DATE_TAG_COLORS.length
                              ]
                            }`}
                          >
                            {date}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">기록 없음</span>
                    )}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-blue-100 px-2 text-sm font-bold text-blue-700">
                      {studyCount}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    ) : null

  return (
    <PageShell
      title="중국어 학습 대시보드"
      subtitle="목차에서 학습 타입을 선택하면 해당 모드로 이동합니다."
    >
      <section className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <ToggleButton
            key={item.key}
            label={item.label}
            active={filter === item.key}
            onClick={() => setFilter(item.key)}
          />
        ))}
      </section>

      <StatusView
        loading={loading}
        error={error}
        emptyText="표시할 목차가 없습니다."
        hint={reloadHint}
      >
        {content}
      </StatusView>
    </PageShell>
  )
}

export default DashboardPage
