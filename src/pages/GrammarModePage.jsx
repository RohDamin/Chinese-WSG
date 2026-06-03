import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import PageShell from '../components/common/PageShell'
import StatusView from '../components/common/StatusView'
import ToggleButton from '../components/common/ToggleButton'
import UnmemorizedFilter from '../components/common/UnmemorizedFilter'
import MemorizedBadge from '../components/common/MemorizedBadge'
import { useAppData } from '../hooks/useAppData'
import { filterByMemorization, isMemorized } from '../utils/memorization'
import { memorizedCardClass } from '../utils/cardStyles'

function formatClassDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')

  return `${y}.${m}.${d}`
}

function GrammarModePage() {
  const { id = '' } = useParams()
  const [unmemorizedOnly, setUnmemorizedOnly] = useState(false)
  const [showGrammar, setShowGrammar] = useState(true)
  const [showDescription, setShowDescription] = useState(true)
  const { loading, error, reloadHint, getCatalogById, getGrammarByCatalogId } = useAppData()

  const catalog = getCatalogById(id)
  const allRows = getGrammarByCatalogId(id)
  const rows = useMemo(
    () => filterByMemorization(allRows, unmemorizedOnly),
    [allRows, unmemorizedOnly],
  )

  const emptyText = unmemorizedOnly
    ? '미암기 문법 항목이 없습니다.'
    : '해당 목차에 문법 데이터가 없습니다.'

  const content =
    rows.length > 0 ? (
      <>
        <section className="mb-4 flex flex-wrap items-center gap-2">
          <UnmemorizedFilter checked={unmemorizedOnly} onChange={setUnmemorizedOnly} />
          <ToggleButton
            label={`문법${showGrammar ? 'ON' : 'OFF'}`}
            active={showGrammar}
            onClick={() => setShowGrammar((prev) => !prev)}
          />
          <ToggleButton
            label={`설명${showDescription ? 'ON' : 'OFF'}`}
            active={showDescription}
            onClick={() => setShowDescription((prev) => !prev)}
          />
        </section>

        <div className="space-y-4">
          {rows.map((row, index) => {
            const memorized = isMemorized(row)
            return (
              <article
                key={`${row.목차_id}-${row.대상_단어}-${index}`}
                className={memorizedCardClass(
                  memorized,
                  'rounded-2xl border border-slate-200 bg-white p-8 shadow-sm',
                )}
              >
                {memorized ? <MemorizedBadge /> : null}
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                    대상 단어
                  </p>
                  <div className={showGrammar ? '' : 'invisible'}>
                    <p className="font-kaiti mt-2 text-4xl font-bold text-slate-900">
                      {row.대상_단어 || ' '}
                    </p>
                    <p className="mt-2 text-xl text-slate-600">{row.병음 || ' '}</p>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-6">
                  <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                    문법 설명
                  </p>
                  <div className={showDescription ? '' : 'invisible'}>
                    <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-700">
                      {row.문법설명 || ' '}
                    </p>
                  </div>
                </div>

                <footer className="mt-8 flex justify-end text-sm text-slate-500">
                  수업일: {formatClassDate(row.수업일)}
                </footer>
              </article>
            )
          })}
        </div>
      </>
    ) : null

  return (
    <PageShell
      title={catalog?.이름 ?? '문법 모드'}
      subtitle={catalog?.설명 ?? '문법 포인트와 설명을 확인하세요.'}
    >
      <StatusView loading={loading} error={error} emptyText={emptyText} hint={reloadHint}>
        {content}
      </StatusView>
    </PageShell>
  )
}

export default GrammarModePage
