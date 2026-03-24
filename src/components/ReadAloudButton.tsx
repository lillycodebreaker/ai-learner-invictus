import { useState, useCallback, useEffect } from 'react'

export default function ReadAloudButton() {
  const [isReading, setIsReading] = useState(false)

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel()
    }
  }, [])

  const handleReadAloud = useCallback(() => {
    if (!('speechSynthesis' in window)) return

    if (isReading) {
      window.speechSynthesis.cancel()
      setIsReading(false)
      return
    }

    // Grab visible text content from the page, excluding scripts and hidden elements
    const mainContent = document.querySelector('main') || document.body
    const walker = document.createTreeWalker(
      mainContent,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const el = node.parentElement
          if (!el) return NodeFilter.FILTER_REJECT
          // Skip hidden elements, scripts, styles, buttons
          if (el.closest('script, style, noscript, [aria-hidden="true"]')) {
            return NodeFilter.FILTER_REJECT
          }
          // Skip the read-aloud button itself
          if (el.closest('[data-read-aloud]')) {
            return NodeFilter.FILTER_REJECT
          }
          const style = window.getComputedStyle(el)
          if (style.display === 'none' || style.visibility === 'hidden') {
            return NodeFilter.FILTER_REJECT
          }
          const text = node.textContent?.trim()
          if (!text) return NodeFilter.FILTER_REJECT
          return NodeFilter.FILTER_ACCEPT
        },
      }
    )

    const textParts: string[] = []
    while (walker.nextNode()) {
      const text = walker.currentNode.textContent?.trim()
      if (text) textParts.push(text)
    }

    const fullText = textParts.join('. ').replace(/[🎵🎤🎸🤠🎻✨⭐🌈🎉💫🌟🎈🦋🏆🔥💪🌈🎊🎯📚📖💬🔍🔊🕊️💡😊🦁🐘🗺️🙏💭]/g, '')

    if (!fullText) return

    const utterance = new SpeechSynthesisUtterance(fullText)
    utterance.rate = 0.9
    utterance.pitch = 1.1
    utterance.volume = 1
    utterance.onend = () => setIsReading(false)
    utterance.onerror = () => setIsReading(false)

    setIsReading(true)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }, [isReading])

  return (
    <button
      data-read-aloud
      onClick={handleReadAloud}
      className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-xl flex items-center justify-center text-2xl font-bold transition-all duration-300 hover:scale-110 ${
        isReading
          ? 'bg-gradient-to-br from-red-400 to-red-600 text-white animate-pulse'
          : 'bg-gradient-to-br from-blue-400 to-purple-500 text-white'
      }`}
      title={isReading ? 'Stop reading' : 'Read page aloud'}
      aria-label={isReading ? 'Stop reading aloud' : 'Read page aloud'}
    >
      {isReading ? '⏹' : '🔊'}
    </button>
  )
}
