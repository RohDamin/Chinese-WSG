import { useCallback, useEffect, useRef } from 'react'

const ZH_VOICE_PREFIXES = ['zh', 'cmn']

const FEMALE_VOICE_KEYWORDS = [
  'female',
  'woman',
  'girl',
  'xiaoxiao',
  'xiaoyi',
  'xiaomo',
  'xiaorui',
  'xiaoshuang',
  'tingting',
  'ting-ting',
  'meijia',
  'mei-jia',
  'sin-ji',
  'sinji',
  'lina',
  'huihui',
  'yaoyao',
  'shanshan',
]

const MALE_VOICE_KEYWORDS = [
  'male',
  'man',
  'boy',
  'kangkang',
  'kang-kang',
  'yunxi',
  'yunyang',
  'yunjian',
  'yunfeng',
  'yunhao',
  'yunze',
  'yundeng',
  'yunye',
]

function isChineseVoice(voice) {
  return ZH_VOICE_PREFIXES.some((prefix) =>
    voice.lang.toLowerCase().startsWith(prefix),
  )
}

function scoreFemaleVoice(voice) {
  const name = voice.name.toLowerCase()
  const lang = voice.lang.toLowerCase()
  let score = 0

  if (lang === 'zh-cn') score += 4
  if (lang.includes('hans')) score += 2
  if (lang.startsWith('zh-tw') || lang.startsWith('zh-hk')) score += 1

  if (FEMALE_VOICE_KEYWORDS.some((word) => name.includes(word))) score += 12
  if (MALE_VOICE_KEYWORDS.some((word) => name.includes(word))) score -= 20

  return score
}

function pickFemaleChineseVoice(voices) {
  const chineseVoices = voices.filter(isChineseVoice)
  if (chineseVoices.length === 0) return null

  const ranked = [...chineseVoices].sort(
    (a, b) => scoreFemaleVoice(b) - scoreFemaleVoice(a),
  )

  const clearlyFemale = ranked.find((voice) => scoreFemaleVoice(voice) >= 8)
  if (clearlyFemale) return clearlyFemale

  const notMale = ranked.find((voice) => scoreFemaleVoice(voice) >= 0)
  return notMale ?? ranked[0]
}

export function useSpeechSynthesis() {
  const preferredVoiceRef = useRef(null)

  const refreshPreferredVoice = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return

    const voices = window.speechSynthesis.getVoices()
    const picked = pickFemaleChineseVoice(voices)
    if (picked) {
      preferredVoiceRef.current = picked
    }
  }, [])

  useEffect(() => {
    refreshPreferredVoice()

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return

    const handleVoicesChanged = () => refreshPreferredVoice()
    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged)
    window.speechSynthesis.getVoices()

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged)
    }
  }, [refreshPreferredVoice])

  const speak = useCallback(
    (text) => {
      if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return
      }

      const runSpeak = () => {
        const voice =
          preferredVoiceRef.current ??
          pickFemaleChineseVoice(window.speechSynthesis.getVoices())

        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = voice?.lang ?? 'zh-CN'
        utterance.rate = 0.9
        utterance.pitch = 1.05

        if (voice) {
          utterance.voice = voice
        }

        window.speechSynthesis.cancel()
        window.speechSynthesis.speak(utterance)
      }

      const voices = window.speechSynthesis.getVoices()
      if (voices.length > 0) {
        refreshPreferredVoice()
        runSpeak()
        return
      }

      const onVoicesReady = () => {
        window.speechSynthesis.removeEventListener('voiceschanged', onVoicesReady)
        refreshPreferredVoice()
        runSpeak()
      }

      window.speechSynthesis.addEventListener('voiceschanged', onVoicesReady)
      window.speechSynthesis.getVoices()
    },
    [refreshPreferredVoice],
  )

  return { speak }
}
