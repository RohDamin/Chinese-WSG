function StatusView({ loading, error, emptyText, children, hint }) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        데이터를 불러오는 중...
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        <p className="font-medium">데이터 로딩 실패: {error}</p>
        {hint ? <p className="mt-1 text-sm">{hint}</p> : null}
      </div>
    )
  }

  if (!children) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        {emptyText}
      </div>
    )
  }

  return children
}

export default StatusView
