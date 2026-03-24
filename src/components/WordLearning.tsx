import { useState, useEffect } from 'react'
import { VOCAB_WORDS, generateLyrics, type UserPreferences } from '@/lib/learnData'

type WordLearningProps = {
  prefs: UserPreferences
  onComplete: () => void
}

export default function WordLearning({ prefs, onComplete }: WordLearningProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [showLyrics, setShowLyrics] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [learnedWords, setLearnedWords] = useState<Set<number>>(new Set())

  const word = VOCAB_WORDS[currentIndex]
  const lyrics = generateLyrics(word, prefs)
  const progress = ((currentIndex + (isFlipped ? 0.5 : 0)) / VOCAB_WORDS.length) * 100

  useEffect(() => {
    setIsFlipped(false)
    setShowLyrics(false)
    if (isSpeaking) {
      window.speechSynthesis?.cancel()
      setIsSpeaking(false)
    }
  }, [currentIndex])

  // Auto-speak for audio learners when word changes
  useEffect(() => {
    if (prefs.learningStyle === 'audio') {
      const timer = setTimeout(() => {
        handleSpeak()
      }, 800)
      return () => clearTimeout(timer)
    }
  }, [currentIndex])

  const handleSpeak = () => {
    if (isSpeaking) {
      window.speechSynthesis?.cancel()
      setIsSpeaking(false)
      return
    }
    const text = `The word is: ${word.word}. It means: ${word.definition}. Example: ${word.example}`
    setIsSpeaking(true)
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.85
    utterance.pitch = 1.2
    utterance.volume = 1
    utterance.onend = () => setIsSpeaking(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  const handleSpeakLyrics = () => {
    if (isSpeaking) {
      window.speechSynthesis?.cancel()
      setIsSpeaking(false)
      return
    }
    setIsSpeaking(true)
    const cleanLyrics = lyrics.replace(/[🎵🎤🎸🤠🎻✨]/g, '')
    const utterance = new SpeechSynthesisUtterance(cleanLyrics)
    utterance.rate = 0.85
    utterance.pitch = 1.2
    utterance.volume = 1
    utterance.onend = () => setIsSpeaking(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  const markLearned = () => {
    setLearnedWords(new Set([...learnedWords, currentIndex]))
  }

  const handleNext = () => {
    markLearned()
    if (currentIndex < VOCAB_WORDS.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      onComplete()
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1)
  }

  const isLastWord = currentIndex === VOCAB_WORDS.length - 1

  return (
    <div className="min-h-screen p-4 py-8">
      {/* Header */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="fredoka text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            WordWizard 🌟
          </div>
          <div className="bg-white/80 rounded-2xl px-4 py-2 font-bold text-lg text-gray-700 shadow">
            {currentIndex + 1} / {VOCAB_WORDS.length}
          </div>
        </div>

        {/* Progress bar */}
        <div className="bg-white/40 rounded-full h-5 shadow-inner overflow-hidden">
          <div
            className="h-5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 progress-bar-inner flex items-center justify-end pr-2"
            style={{ width: `${Math.max(5, progress)}%` }}
          >
            <span className="text-xs">⭐</span>
          </div>
        </div>

        {/* Word dots */}
        <div className="flex gap-1.5 mt-3 flex-wrap justify-center">
          {VOCAB_WORDS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-6 h-6 rounded-full transition-all duration-200 text-sm ${
                learnedWords.has(i)
                  ? 'bg-green-400 shadow-md'
                  : i === currentIndex
                  ? 'bg-purple-500 shadow-lg scale-125'
                  : 'bg-white/50 hover:bg-white/80'
              }`}
              title={VOCAB_WORDS[i].word}
            >
              {learnedWords.has(i) ? '✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Main Word Card */}
      <div className="max-w-2xl mx-auto">
        <div
          className={`bg-white rounded-3xl shadow-2xl overflow-hidden rainbow-border card-bounce`}
          key={currentIndex}
        >
          {/* Word header */}
          <div className={`bg-gradient-to-br ${word.color} p-8 text-center text-white`}>
            <div className="text-8xl mb-3 float inline-block">{word.emoji}</div>
            <h2 className="fredoka text-5xl font-bold glow-text mb-2">{word.word}</h2>
            <div className="text-xl font-semibold opacity-90">Word #{currentIndex + 1}</div>
          </div>

          {/* Definition section */}
          <div className="p-6">
            {!isFlipped ? (
              <div className="text-center">
                <div className="text-2xl mb-4 text-gray-600 font-bold">
                  What does <span className="text-purple-600">"{word.word}"</span> mean?
                </div>
                <button
                  onClick={() => { setIsFlipped(true); markLearned() }}
                  className="bubble-btn bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 text-xl"
                >
                  🔍 Reveal the meaning!
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-purple-50 rounded-2xl p-4 border-3 border-purple-200">
                  <div className="text-purple-600 font-bold text-lg mb-1">📖 Definition</div>
                  <div className="text-gray-800 text-xl font-semibold">{word.definition}</div>
                </div>

                <div className="bg-blue-50 rounded-2xl p-4 border-3 border-blue-200">
                  <div className="text-blue-600 font-bold text-lg mb-1">💬 Example Sentence</div>
                  <div className="text-gray-800 text-xl italic">"{word.example}"</div>
                </div>

                {/* Audio controls */}
                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={handleSpeak}
                    className={`bubble-btn flex-1 py-3 text-base ${
                      isSpeaking
                        ? 'bg-gradient-to-r from-gray-400 to-gray-500'
                        : 'bg-gradient-to-r from-blue-400 to-cyan-500'
                    }`}
                  >
                    {isSpeaking ? '🔊 Speaking...' : '🔊 Hear the word!'}
                  </button>

                  <button
                    onClick={() => setShowLyrics(!showLyrics)}
                    className="bubble-btn flex-1 py-3 text-base bg-gradient-to-r from-pink-400 to-rose-500"
                  >
                    🎵 {showLyrics ? 'Hide song' : 'See my song!'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Song Lyrics Card */}
        {showLyrics && isFlipped && (
          <div className="bg-white rounded-3xl shadow-xl mt-4 overflow-hidden pop-in">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-4 flex items-center justify-between">
              <div className="text-white fredoka text-2xl font-bold">
                🎵 Your Personalized Song!
              </div>
              <button
                onClick={handleSpeakLyrics}
                className="bg-white/30 hover:bg-white/50 text-white font-bold px-4 py-2 rounded-xl transition-colors"
              >
                {isSpeaking ? '⏸ Stop' : '▶ Play'}
              </button>
            </div>

            <div className="p-6">
              {prefs.learningStyle === 'visual' ? (
                <div className="space-y-3">
                  {/* Visual style: colorful blocks */}
                  {lyrics.split('\n').map((line, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-xl text-lg font-semibold ${
                        i === 0 || i === lyrics.split('\n').length - 1
                          ? 'bg-yellow-100 text-yellow-800 text-center text-xl'
                          : line.includes(word.word.toUpperCase())
                          ? 'bg-purple-100 text-purple-800 font-bold text-xl border-2 border-purple-300'
                          : 'bg-gray-50 text-gray-700'
                      }`}
                    >
                      {line || <br />}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-gray-900 rounded-2xl p-6 text-green-400 font-mono text-lg leading-relaxed whitespace-pre-line">
                  {lyrics}
                </div>
              )}

              <div className="mt-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-4 border-2 border-pink-200">
                <div className="font-bold text-purple-600 text-lg">💡 Remember:</div>
                <div className="text-gray-700 text-xl mt-1">
                  <strong className="text-purple-700">{word.word}</strong> = {word.definition}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`bubble-btn flex-1 py-4 text-xl ${
              currentIndex === 0
                ? 'bg-gray-300 cursor-not-allowed shadow-none'
                : 'bg-gradient-to-r from-gray-400 to-gray-500'
            }`}
          >
            ← Previous
          </button>

          <button
            onClick={handleNext}
            className={`bubble-btn flex-2 flex-grow-2 py-4 text-xl bg-gradient-to-r ${word.color}`}
            style={{ flexGrow: 2 }}
          >
            {isLastWord ? '🎯 Take the Quiz!' : 'Next Word →'}
          </button>
        </div>

        {/* Encouragement */}
        {learnedWords.size > 0 && (
          <div className="text-center mt-4 pop-in">
            <span className="bg-white/80 rounded-full px-6 py-2 text-lg font-bold text-purple-600 shadow">
              {learnedWords.size === VOCAB_WORDS.length
                ? '🎉 All words learned! Amazing!'
                : learnedWords.size >= 7
                ? `⭐ ${learnedWords.size} words down! You're a star!`
                : learnedWords.size >= 4
                ? `🔥 ${learnedWords.size} words! Keep going!`
                : `💪 ${learnedWords.size} word${learnedWords.size > 1 ? 's' : ''} learned! Great start!`}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
