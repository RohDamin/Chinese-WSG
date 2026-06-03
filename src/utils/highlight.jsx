import { Fragment } from 'react'

export function renderHighlightedText(text, keyword) {
  if (!text) return null
  if (!keyword) return text

  const parts = text.split(keyword)
  if (parts.length === 1) return text

  return parts.map((part, index) => (
    <Fragment key={`${part}-${index}`}>
      {part}
      {index < parts.length - 1 ? (
        <span className="font-bold text-blue-600">{keyword}</span>
      ) : null}
    </Fragment>
  ))
}
