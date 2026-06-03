import Papa from 'papaparse'

const SHEET_ID = '1vOSTQu5VOSG5iWitFU_lgvU19e8KsPePcHGwaZ60MN8'
const BASE_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=`

const SHEET_NAMES = {
  catalog: '목차',
  words: '단어_데이터',
  sentences: '문장_데이터',
  grammar: '문법_데이터',
}

const COLUMN_ALIASES = {
  'id (고유ID)': 'id',
  '순서(옵션)': '순서',
}

const normalizeRow = (row) => {
  const output = {}

  Object.entries(row).forEach(([key, value]) => {
    if (!key) {
      return
    }

    const normalizedKey = key.trim()
    const canonicalKey = COLUMN_ALIASES[normalizedKey] ?? normalizedKey
    output[canonicalKey] = typeof value === 'string' ? value.trim() : value
  })

  return output
}

async function fetchSheetCsv(sheetName) {
  const response = await fetch(`${BASE_URL}${encodeURIComponent(sheetName)}`)
  if (!response.ok) {
    throw new Error(`${sheetName} 시트 요청 실패: ${response.status}`)
  }

  return response.text()
}

function parseCsv(text) {
  const parsed = Papa.parse(text, {
    header: true,
    skipEmptyLines: true,
  })

  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors[0].message)
  }

  return parsed.data.map(normalizeRow)
}

export async function fetchSheetRows(sheetName) {
  const csvText = await fetchSheetCsv(sheetName)
  return parseCsv(csvText)
}

export async function fetchLearningData() {
  const [catalogRows, wordRows, sentenceRows, grammarRows] = await Promise.all([
    fetchSheetRows(SHEET_NAMES.catalog),
    fetchSheetRows(SHEET_NAMES.words),
    fetchSheetRows(SHEET_NAMES.sentences),
    fetchSheetRows(SHEET_NAMES.grammar),
  ])

  return {
    catalog: catalogRows,
    words: wordRows,
    sentences: sentenceRows,
    grammar: grammarRows,
  }
}
