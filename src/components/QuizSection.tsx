import { useState, useCallback } from 'react'
import { VOCAB_WORDS } from '@/lib/learnData'

type QuizQuestion = {
  type: 'multiple-choice' | 'fill-blank'
  wordIndex: number
  question: string
  options?: string[]
  answer: string
  blankSentence?: string
}

type QuizSectionProps = {
  onComplete: (score: number, total: number) => void
}

function generateQuiz(): QuizQuestion[] {
  const questions: QuizQuestion[] = []
  const shuffled = [...VOCAB_WORDS].sort(() => Math.random() - 0.5)

  // 5 multiple choice questions
  for (let i = 0; i < 5; i++) {
    const word = shuffled[i]
    const wordIdx = VOCAB_WORDS.indexOf(word)
    const wrongOptions = VOCAB_WORDS
      .filter((_, idx) => idx !== wordIdx)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((w) => w.definition)
    const options = [...wrongOptions, word.definition].sort(() => Math.random() - 0.5)

    questions.push({
      type: 'multiple-choice',
      wordIndex: wordIdx,
      question: `What does "${word.word}" mean?`,
      options,
      answer: word.definition,
    })
  }

  // 3 fill-in-the-blank questions
  for (let i = 5; i < 8; i++) {
    const word = shuffled[i % shuffled.length]
    const wordIdx = VOCAB_WORDS.indexOf(word)
    const sentence = word.example.replace(
      new RegExp(word.word, 'gi'),
      '_______'
    )

    questions.push({
      type: 'fill-blank',
      wordIndex: wordIdx,
      question: 'Fill in the blank to complete the sentence:',
      blankSentence: sentence,
      answer: word.word.toLowerCase(),
    })
  }

  return questions
}

const ENCOURAGEMENTS_CORRECT = [
  'Amazing! 🌟', 'You got it! 🎉', 'Brilliant! ⭐', 'Superstar! 🚀', 'Fantastic! 🎊',
  'Incredible! 💫', 'That\'s right! 🏆', 'Genius! 🧠',
]
const ENCOURAGEMENTS_WRONG = [
  'Almost there! 💪', 'Keep trying! 🌈', 'Don\'t give up! ✨', 'You can do it! 🦁',
]

export default function QuizSection({ onComplete }: QuizSectionProps) {
  const [questions] = useState<QuizQuestion[]>(() => generateQuiz())
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [fillAnswer, setFillAnswer] = useState('')
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [score, setScore] = useState(0)
  const [encouragement, setEncouragement] = useState('')

  const question = questions[currentQ]
  const progress = ((currentQ) / questions.length) * 100

  const checkAnswer = useCallback((answer: string) => {
    const correct = answer.trim().toLowerCase() === question.answer.trim().toLowerCase()
    setIsCorrect(correct)
    setIsAnswered(true)
    if (correct) {
      setScore((s) => s + 1)
      setEncouragement(ENCOURAGEMENTS_CORRECT[Math.floor(Math.random() * ENCOURAGEMENTS_CORRECT.length)])
    } else {
      setEncouragement(ENCOURAGEMENTS_WRONG[Math.floor(Math.random() * ENCOURAGEMENTS_WRONG.length)])
    }
  }, [question])

  const handleMCSelect = (option: string) => {
    if (isAnswered) return
    setSelected(option)
    checkAnswer(option)
  }

  const handleFillSubmit = () => {
    if (!fillAnswer.trim() || isAnswered) return
    checkAnswer(fillAnswer)
  }

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1)
      setSelected(null)
      setFillAnswer('')
      setIsAnswered(false)
      setIsCorrect(false)
      setEncouragement('')
    } else {
      onComplete(score + (isCorrect ? 1 : 0), questions.length)
    }
  }

  const word = VOCAB_WORDS[question.wordIndex]
  const isLastQuestion = currentQ === questions.length - 1

  return (
    <div className="min-h-screen p-4 py-8">
      {/* Header */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="fredoka text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            Quiz Time! 🎯
          </div>
          <div className="bg-white/80 rounded-2xl px-4 py-2 font-bold text-lg shadow">
            <span className="text-green-600">{score}</span>
            <span className="text-gray-500"> / {currentQ + (isAnswered ? 1 : 0)}</span>
          </div>
        </div>

        <div className="bg-white/40 rounded-full h-5 shadow-inner overflow-hidden">
          <div
            className="h-5 rounded-full bg-gradient-to-r from-blue-500 to-green-500 progress-bar-inner"
            style={{ width: `${Math.max(5, progress)}%` }}
          />
        </div>

        <div className="flex justify-between text-sm font-bold text-white/80 mt-1 px-1">
          <span>Question {currentQ + 1} of {questions.length}</span>
          <span>{question.type === 'multiple-choice' ? '🔘 Multiple Choice' : '✏️ Fill in the Blank'}</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="max-w-2xl mx-auto" key={currentQ}>
        <div className={`bg-white rounded-3xl shadow-2xl overflow-hidden rainbow-border card-bounce ${
          isAnswered ? (isCorrect ? 'correct-glow' : 'wrong-glow') : ''
        }`}>
          {/* Word banner */}
          <div className={`bg-gradient-to-br ${word.color} px-6 py-4 flex items-center gap-4`}>
            <span className="text-5xl">{word.emoji}</span>
            <div className="text-white">
              <div className="text-sm font-bold opacity-80">Word being tested:</div>
              <div className="fredoka text-3xl font-bold">{word.word}</div>
            </div>
          </div>

          <div className="p-6">
            {/* Question text */}
            <div className="text-gray-700 text-2xl font-bold mb-2">{question.question}</div>

            {question.type === 'fill-blank' && (
              <div className="bg-blue-50 rounded-2xl p-4 mb-4 text-xl font-semibold text-gray-800 border-2 border-blue-200">
                {question.blankSentence}
              </div>
            )}

            {/* Multiple Choice */}
            {question.type === 'multiple-choice' && question.options && (
              <div className="space-y-3">
                {question.options.map((option, idx) => {
                  let btnClass = 'border-3 border-gray-200 bg-gray-50 hover:border-blue-300 hover:bg-blue-50'
                  if (isAnswered) {
                    if (option === question.answer) {
                      btnClass = 'border-4 border-green-500 bg-green-100 text-green-800'
                    } else if (option === selected && !isCorrect) {
                      btnClass = 'border-4 border-red-500 bg-red-100 text-red-800'
                    } else {
                      btnClass = 'border-3 border-gray-200 bg-gray-50 opacity-60'
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleMCSelect(option)}
                      disabled={isAnswered}
                      className={`w-full p-4 rounded-2xl text-left text-lg font-semibold transition-all duration-200 ${btnClass} ${
                        !isAnswered ? 'cursor-pointer' : ''
                      }`}
                    >
                      <span className="mr-3 text-2xl">
                        {isAnswered
                          ? option === question.answer
                            ? '✅'
                            : option === selected && !isCorrect
                            ? '❌'
                            : '○'
                          : ['🅐', '🅑', '🅒', '🅓'][idx]}
                      </span>
                      {option}
                    </button>
                  )
                })}
              </div>
            )}

            {/* Fill in the blank */}
            {question.type === 'fill-blank' && (
              <div className="space-y-3">
                <input
                  type="text"
                  value={fillAnswer}
                  onChange={(e) => setFillAnswer(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !isAnswered && handleFillSubmit()}
                  disabled={isAnswered}
                  placeholder="Type the missing word..."
                  className={`w-full border-4 rounded-2xl px-5 py-4 text-xl font-bold focus:outline-none transition-colors ${
                    isAnswered
                      ? isCorrect
                        ? 'border-green-500 bg-green-50 text-green-800'
                        : 'border-red-500 bg-red-50 text-red-800'
                      : 'border-purple-300 focus:border-purple-500'
                  }`}
                  autoFocus
                />
                {!isAnswered && (
                  <button
                    onClick={handleFillSubmit}
                    disabled={!fillAnswer.trim()}
                    className={`bubble-btn w-full py-4 text-xl ${
                      fillAnswer.trim()
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                        : 'bg-gray-300 cursor-not-allowed shadow-none'
                    }`}
                  >
                    Check My Answer! ✓
                  </button>
                )}
                {isAnswered && !isCorrect && (
                  <div className="bg-blue-50 rounded-2xl p-4 border-2 border-blue-200">
                    <div className="text-blue-600 font-bold">💡 The answer was:</div>
                    <div className="text-2xl font-bold text-blue-800">{word.word}</div>
                  </div>
                )}
              </div>
            )}

            {/* Feedback */}
            {isAnswered && (
              <div className={`mt-5 rounded-2xl p-5 text-center pop-in ${
                isCorrect ? 'bg-green-50 border-3 border-green-300' : 'bg-orange-50 border-3 border-orange-300'
              }`}>
                <div className={`text-4xl font-bold fredoka mb-2 ${
                  isCorrect ? 'text-green-600' : 'text-orange-600'
                }`}>
                  {encouragement}
                </div>
                {isCorrect ? (
                  <div className="text-green-700 text-lg font-semibold">
                    <strong>{word.word}</strong> means: {word.definition} 🎉
                  </div>
                ) : (
                  <div className="text-orange-700 text-lg font-semibold">
                    Remember: <strong>{word.word}</strong> means "{word.definition}"
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Next button */}
        {isAnswered && (
          <button
            onClick={handleNext}
            className="bubble-btn w-full mt-4 py-5 text-2xl bg-gradient-to-r from-blue-500 to-green-500 pop-in"
          >
            {isLastQuestion ? '🏆 See My Results!' : 'Next Question →'}
          </button>
        )}
      </div>
    </div>
  )
}
