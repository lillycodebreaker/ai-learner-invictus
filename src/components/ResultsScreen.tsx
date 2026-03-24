import { useEffect, useState } from 'react'
import type { UserPreferences } from '@/lib/learnData'

type ResultsScreenProps = {
  score: number
  total: number
  prefs: UserPreferences
  onRestart: () => void
  onRetakeQuiz: () => void
  onReviewWords: () => void
}

function Confetti() {
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 2}s`,
    duration: `${2 + Math.random() * 3}s`,
    color: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43'][
      Math.floor(Math.random() * 8)
    ],
    size: `${8 + Math.random() * 12}px`,
  }))

  return (
    <div className="confetti-container">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  )
}

export default function ResultsScreen({
  score,
  total,
  prefs,
  onRestart,
  onRetakeQuiz,
  onReviewWords,
}: ResultsScreenProps) {
  const [showConfetti, setShowConfetti] = useState(false)
  const percentage = Math.round((score / total) * 100)

  const getGrade = () => {
    if (percentage >= 90) return { grade: 'A+', emoji: '🏆', message: 'Word Wizard Master!', color: 'from-yellow-400 to-orange-500' }
    if (percentage >= 80) return { grade: 'A', emoji: '⭐', message: 'Superstar Speller!', color: 'from-green-400 to-teal-500' }
    if (percentage >= 70) return { grade: 'B', emoji: '🌟', message: 'Amazing Learner!', color: 'from-blue-400 to-purple-500' }
    if (percentage >= 60) return { grade: 'C', emoji: '💪', message: 'Good Effort!', color: 'from-purple-400 to-pink-500' }
    return { grade: 'Try Again', emoji: '🌈', message: 'Keep Practicing!', color: 'from-pink-400 to-rose-500' }
  }

  const gradeInfo = getGrade()

  useEffect(() => {
    if (percentage >= 60) {
      setShowConfetti(true)
      const timer = setTimeout(() => setShowConfetti(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [])

  const stars = Math.ceil((score / total) * 5)

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {showConfetti && <Confetti />}

      <div className="max-w-lg w-full">
        {/* Main results card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden rainbow-border card-bounce">
          {/* Grade banner */}
          <div className={`bg-gradient-to-br ${gradeInfo.color} p-8 text-center text-white`}>
            <div className="text-8xl mb-3 float inline-block">{gradeInfo.emoji}</div>
            <div className="fredoka text-5xl font-bold glow-text mb-2">{gradeInfo.grade}</div>
            <div className="text-2xl font-bold opacity-90">{gradeInfo.message}</div>
            <div className="text-lg mt-2 opacity-80">
              Great job, {prefs.name}! 🎉
            </div>
          </div>

          <div className="p-8">
            {/* Score display */}
            <div className="text-center mb-6">
              <div className="text-6xl font-bold fredoka bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                {score} / {total}
              </div>
              <div className="text-gray-500 text-xl font-semibold mt-1">
                {percentage}% Correct!
              </div>

              {/* Star rating */}
              <div className="flex justify-center gap-2 mt-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className={`text-5xl transition-all duration-300 ${
                      s <= stars ? 'opacity-100 star-spin' : 'opacity-20'
                    }`}
                    style={{ animationDelay: `${s * 0.2}s` }}
                  >
                    ⭐
                  </span>
                ))}
              </div>
            </div>

            {/* Stats breakdown */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-green-50 rounded-2xl p-4 text-center border-2 border-green-200">
                <div className="text-3xl font-bold text-green-600">{score}</div>
                <div className="text-sm font-bold text-green-500">✅ Correct</div>
              </div>
              <div className="bg-red-50 rounded-2xl p-4 text-center border-2 border-red-200">
                <div className="text-3xl font-bold text-red-500">{total - score}</div>
                <div className="text-sm font-bold text-red-400">❌ Missed</div>
              </div>
              <div className="bg-purple-50 rounded-2xl p-4 text-center border-2 border-purple-200">
                <div className="text-3xl font-bold text-purple-600">{total}</div>
                <div className="text-sm font-bold text-purple-400">📝 Total</div>
              </div>
            </div>

            {/* Fun messages */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-4 border-2 border-yellow-200 mb-6">
              <div className="text-center">
                {percentage === 100 && (
                  <p className="text-orange-700 font-bold text-lg">
                    🎊 PERFECT SCORE! You're an absolute Word Wizard! {prefs.singer} would be proud! 🎊
                  </p>
                )}
                {percentage >= 80 && percentage < 100 && (
                  <p className="text-orange-700 font-bold text-lg">
                    You're on fire! 🔥 {prefs.singer} says you're amazing!
                  </p>
                )}
                {percentage >= 60 && percentage < 80 && (
                  <p className="text-orange-700 font-bold text-lg">
                    You're getting there! 💪 Review the words and try again — you've got this!
                  </p>
                )}
                {percentage < 60 && (
                  <p className="text-orange-700 font-bold text-lg">
                    Don't worry! Every word wizard needs practice. Review the words and try again! 🌟
                  </p>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-3">
              <button
                onClick={onRetakeQuiz}
                className="bubble-btn w-full py-4 text-xl bg-gradient-to-r from-blue-500 to-purple-500"
              >
                🎯 Try the Quiz Again!
              </button>
              <button
                onClick={onReviewWords}
                className="bubble-btn w-full py-4 text-xl bg-gradient-to-r from-green-500 to-teal-500"
              >
                📚 Review Words Again
              </button>
              <button
                onClick={onRestart}
                className="bubble-btn w-full py-4 text-xl bg-gradient-to-r from-pink-400 to-rose-500"
              >
                🌟 Start Fresh Adventure!
              </button>
            </div>
          </div>
        </div>

        {/* Bottom fun message */}
        <div className="text-center mt-6">
          <div className="bg-white/60 rounded-2xl px-6 py-3 inline-block text-lg font-bold text-purple-700 shadow">
            🎵 Keep learning, {prefs.name}! Words are your superpower! 🎵
          </div>
        </div>
      </div>
    </div>
  )
}
