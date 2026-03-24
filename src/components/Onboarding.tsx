import { useState } from 'react'
import { MUSIC_GENRES, GENRE_EMOJIS, type UserPreferences } from '@/lib/learnData'

type OnboardingProps = {
  onComplete: (prefs: UserPreferences) => void
}

const STEP_EMOJIS = ['👋', '🎵', '⭐', '🎨']
const STEP_COLORS = [
  'from-pink-400 to-purple-500',
  'from-blue-400 to-cyan-500',
  'from-yellow-400 to-orange-500',
  'from-green-400 to-teal-500',
]

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [musicGenre, setMusicGenre] = useState('')
  const [singer, setSinger] = useState('')
  const [learningStyle, setLearningStyle] = useState<'visual' | 'audio' | ''>('')

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
    else if (learningStyle) {
      onComplete({ name, musicGenre, singer, learningStyle })
    }
  }

  const canProceed = [
    name.trim().length > 0,
    musicGenre.length > 0,
    singer.trim().length > 0,
    learningStyle.length > 0,
  ][step]

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {['⭐', '🌈', '✨', '🎉', '💫', '🌟', '🎈', '🦋'].map((emoji, i) => (
          <div
            key={i}
            className="absolute text-4xl float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${5 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${2.5 + i * 0.3}s`,
              opacity: 0.6,
            }}
          >
            {emoji}
          </div>
        ))}
      </div>

      <div className="w-full max-w-lg card-bounce">
        {/* Progress bar */}
        <div className="bg-white/30 rounded-full h-4 mb-6 shadow-inner">
          <div
            className={`h-4 rounded-full bg-gradient-to-r ${STEP_COLORS[step]} progress-bar-inner`}
            style={{ width: `${((step + 1) / 4) * 100}%` }}
          />
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 rainbow-border">
          {/* Step indicator */}
          <div className="flex justify-center gap-2 mb-6">
            {[0, 1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300 ${
                  s === step
                    ? `bg-gradient-to-br ${STEP_COLORS[s]} text-white scale-110 shadow-lg`
                    : s < step
                    ? 'bg-green-400 text-white'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                {s < step ? '✓' : STEP_EMOJIS[s]}
              </div>
            ))}
          </div>

          {/* Step 0: Name */}
          {step === 0 && (
            <div className="text-center">
              <div className="text-7xl mb-4 float inline-block">👋</div>
              <h1 className="fredoka text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-3">
                Welcome, Learner!
              </h1>
              <p className="text-gray-600 text-xl mb-8">
                Get ready for an <span className="font-bold text-purple-500">amazing word adventure!</span> 🚀
              </p>
              <label className="block text-left text-gray-700 font-bold text-xl mb-2">
                What's your name?
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type your name here..."
                className="w-full border-4 border-purple-300 rounded-2xl px-5 py-4 text-xl font-bold focus:border-purple-500 focus:outline-none transition-colors"
                onKeyDown={(e) => e.key === 'Enter' && canProceed && handleNext()}
                autoFocus
              />
              {name && (
                <div className="mt-4 text-2xl font-bold text-purple-600 pop-in">
                  Nice to meet you, {name}! 🎉
                </div>
              )}
            </div>
          )}

          {/* Step 1: Music Genre */}
          {step === 1 && (
            <div className="text-center">
              <div className="text-7xl mb-4 float inline-block">🎵</div>
              <h2 className="fredoka text-3xl font-bold bg-gradient-to-r from-blue-500 to-cyan-600 bg-clip-text text-transparent mb-3">
                What's your music vibe?
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Hi {name}! Pick your favorite music style! 🎶
              </p>
              <div className="grid grid-cols-2 gap-3">
                {MUSIC_GENRES.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setMusicGenre(genre)}
                    className={`p-4 rounded-2xl border-4 font-bold text-lg transition-all duration-200 ${
                      musicGenre === genre
                        ? 'border-blue-500 bg-gradient-to-br from-blue-400 to-cyan-500 text-white shadow-lg scale-105'
                        : 'border-gray-200 bg-gray-50 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{GENRE_EMOJIS[genre]}</span>
                    {genre}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Singer */}
          {step === 2 && (
            <div className="text-center">
              <div className="text-7xl mb-4 float inline-block">⭐</div>
              <h2 className="fredoka text-3xl font-bold bg-gradient-to-r from-yellow-500 to-orange-600 bg-clip-text text-transparent mb-3">
                Your Favorites!
              </h2>
              <p className="text-gray-600 text-lg mb-6">This will be in your songs! 🎤</p>

              <div className="text-left">
                <label className="block text-gray-700 font-bold text-xl mb-2">
                  🎤 Favorite singer or band?
                </label>
                <input
                  type="text"
                  value={singer}
                  onChange={(e) => setSinger(e.target.value)}
                  placeholder="e.g. Taylor Swift, BTS, Billie Eilish..."
                  className="w-full border-4 border-yellow-300 rounded-2xl px-5 py-4 text-xl font-bold focus:border-yellow-500 focus:outline-none transition-colors"
                  onKeyDown={(e) => e.key === 'Enter' && canProceed && handleNext()}
                  autoFocus
                />
              </div>
            </div>
          )}

          {/* Step 3: Learning Style */}
          {step === 3 && (
            <div className="text-center">
              <div className="text-7xl mb-4 float inline-block">🎨</div>
              <h2 className="fredoka text-3xl font-bold bg-gradient-to-r from-green-500 to-teal-600 bg-clip-text text-transparent mb-3">
                How do you learn best?
              </h2>
              <p className="text-gray-600 text-lg mb-6">Pick your superpower learning style! 💪</p>

              <div className="grid grid-cols-1 gap-4">
                <button
                  onClick={() => setLearningStyle('visual')}
                  className={`p-6 rounded-3xl border-4 text-left transition-all duration-200 ${
                    learningStyle === 'visual'
                      ? 'border-green-500 bg-gradient-to-br from-green-400 to-teal-500 text-white shadow-xl scale-105'
                      : 'border-gray-200 bg-gray-50 hover:border-green-300'
                  }`}
                >
                  <div className="text-5xl mb-2">👁️</div>
                  <div className="text-2xl font-bold mb-1">Visual Learner</div>
                  <div className={`text-lg ${learningStyle === 'visual' ? 'text-white/90' : 'text-gray-500'}`}>
                    I love pictures, colors, and seeing things! 🎨
                  </div>
                </button>

                <button
                  onClick={() => setLearningStyle('audio')}
                  className={`p-6 rounded-3xl border-4 text-left transition-all duration-200 ${
                    learningStyle === 'audio'
                      ? 'border-teal-500 bg-gradient-to-br from-blue-400 to-purple-500 text-white shadow-xl scale-105'
                      : 'border-gray-200 bg-gray-50 hover:border-blue-300'
                  }`}
                >
                  <div className="text-5xl mb-2">👂</div>
                  <div className="text-2xl font-bold mb-1">Audio Learner</div>
                  <div className={`text-lg ${learningStyle === 'audio' ? 'text-white/90' : 'text-gray-500'}`}>
                    I love songs, sounds, and listening! 🎵
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              className={`px-6 py-3 rounded-2xl font-bold text-lg border-4 border-gray-300 text-gray-500 transition-all duration-200 hover:border-gray-400 ${
                step === 0 ? 'invisible' : ''
              }`}
            >
              ← Back
            </button>

            <button
              onClick={handleNext}
              disabled={!canProceed}
              className={`bubble-btn px-8 py-4 text-xl ${
                canProceed
                  ? `bg-gradient-to-r ${STEP_COLORS[step]}`
                  : 'bg-gray-300 cursor-not-allowed shadow-none transform-none'
              }`}
            >
              {step === 3 ? "Let's Learn! 🚀" : 'Next →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
