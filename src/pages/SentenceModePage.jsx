import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import PageShell from '../components/common/PageShell'
import StatusView from '../components/common/StatusView'
import ToggleButton from '../components/common/ToggleButton'
import UnmemorizedFilter from '../components/common/UnmemorizedFilter'
import MemorizedBadge from '../components/common/MemorizedBadge'
import { useAppData } from '../hooks/useAppData'
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis'
import { renderHighlightedText } from '../utils/highlight.jsx'
import { filterByMemorization, isMemorized } from '../utils/memorization'
import { memorizedCardClass } from '../utils/cardStyles'

function SentenceModePage() {
  const { id = '' } = useParams()
  const [index, setIndex] = useState(0)
  const [unmemorizedOnly, setUnmemorizedOnly] = useState(false)
  const [showSentence, setShowSentence] = useState(true)
  const [showPinyin, setShowPinyin] = useState(true)
  const [showMeaning, setShowMeaning] = useState(true)
  const { loading, error, reloadHint, getCatalogById, getSentencesByCatalogId } = useAppData()
  const { speak } = useSpeechSynthesis()

  const catalog = getCatalogById(id)
  const allRows = getSentencesByCatalogId(id)
  const rows = useMemo(
    () => filterByMemorization(allRows, unmemorizedOnly),
    [allRows, unmemorizedOnly],
  )

  const safeIndex = Math.min(index, Math.max(rows.length - 1, 0))
  const row = rows[safeIndex]
  const memorized = row ? isMemorized(row) : false

  const highlightedPinyin = useMemo(() => {
    if (!row?.병음) return null
    return renderHighlightedText(row.병음, row.강조_단어)
  }, [row])

  const emptyText = unmemorizedOnly
    ? '미암기 문장이 없습니다.'
    : '해당 목차에 문장 데이터가 없습니다.'

  const content = row ? (
    <>
      <section className="mb-4 flex flex-wrap items-center gap-2">
        <UnmemorizedFilter
          checked={unmemorizedOnly}
          onChange={(checked) => {
            setUnmemorizedOnly(checked)
            setIndex(0)
          }}
        />
        <ToggleButton
          label={`문장${showSentence ? 'ON' : 'OFF'}`}
          active={showSentence}
          onClick={() => setShowSentence((prev) => !prev)}
        />
        <ToggleButton
          label={`병음${showPinyin ? 'ON' : 'OFF'}`}
          active={showPinyin}
          onClick={() => setShowPinyin((prev) => !prev)}
        />
        <ToggleButton
          label={`뜻${showMeaning ? 'ON' : 'OFF'}`}
          active={showMeaning}
          onClick={() => setShowMeaning((prev) => !prev)}
        />
      </section>

      <article
        onClick={() => speak(row.문장)}
        className={memorizedCardClass(
          memorized,
          'cursor-pointer rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-blue-200 hover:bg-blue-50',
        )}
      >
        {memorized ? <MemorizedBadge /> : null}
        <p
          className={`text-3xl font-bold leading-relaxed ${
            showSentence ? 'text-slate-900' : 'invisible'
          }`}
        >
          <span className="font-kaiti">
            {showSentence ? renderHighlightedText(row.문장, row.강조_단어) : row.문장 || ' '}
          </span>
        </p>
        <p className={`mt-4 text-xl ${showPinyin ? 'text-slate-600' : 'invisible'}`}>
          {showPinyin ? highlightedPinyin ?? row.병음 : row.병음 || ' '}
        </p>
        <p className={`mt-3 text-lg ${showMeaning ? 'text-slate-500' : 'invisible'}`}>
          {row.뜻 || ' '}
        </p>
      </article>

      <footer className="mt-5 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
        <button
          type="button"
          onClick={() => setIndex((prev) => Math.max(0, prev - 1))}
          disabled={safeIndex === 0}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Prev
        </button>
        <p className="text-sm text-slate-600">
          {safeIndex + 1} / {rows.length}
        </p>
        <button
          type="button"
          onClick={() => setIndex((prev) => Math.min(rows.length - 1, prev + 1))}
          disabled={safeIndex === rows.length - 1}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </footer>
    </>
  ) : null

  return (
    <PageShell
      title={catalog?.이름 ?? '문장 모드'}
      subtitle={catalog?.설명 ?? '문장을 클릭하면 TTS로 재생합니다.'}
    >
      <StatusView loading={loading} error={error} emptyText={emptyText} hint={reloadHint}>
        {content}
      </StatusView>
    </PageShell>
  )
}

export default SentenceModePage
