import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import Onboarding from '@/components/Onboarding'
import WordLearning from '@/components/WordLearning'
import QuizSection from '@/components/QuizSection'
import ResultsScreen from '@/components/ResultsScreen'
import type { UserPreferences } from '@/lib/learnData'

type AppStep = 'onboarding' | 'learning' | 'quiz' | 'results'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const [step, setStep] = useState<AppStep>('onboarding')
  const [prefs, setPrefs] = useState<UserPreferences | null>(null)
  const [quizScore, setQuizScore] = useState({ score: 0, total: 0 })

  const handleOnboardingComplete = (userPrefs: UserPreferences) => {
    setPrefs(userPrefs)
    setStep('learning')
  }

  const handleLearningComplete = () => {
    setStep('quiz')
  }

  const handleQuizComplete = (score: number, total: number) => {
    setQuizScore({ score, total })
    setStep('results')
  }

  const handleRestart = () => {
    setPrefs(null)
    setStep('onboarding')
  }

  const handleRetakeQuiz = () => {
    setStep('quiz')
  }

  const handleReviewWords = () => {
    setStep('learning')
  }

  return (
    <div className="min-h-screen">
      {step === 'onboarding' && (
        <Onboarding onComplete={handleOnboardingComplete} />
      )}
      {step === 'learning' && prefs && (
        <WordLearning prefs={prefs} onComplete={handleLearningComplete} />
      )}
      {step === 'quiz' && (
        <QuizSection onComplete={handleQuizComplete} />
      )}
      {step === 'results' && prefs && (
        <ResultsScreen
          score={quizScore.score}
          total={quizScore.total}
          prefs={prefs}
          onRestart={handleRestart}
          onRetakeQuiz={handleRetakeQuiz}
          onReviewWords={handleReviewWords}
        />
      )}
    </div>
  )
}
