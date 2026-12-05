import { useState } from 'react'
import '../index.css'

const options = [
  { value: 'never', label: 'Never' },
  { value: 'last-five-months', label: 'In the last 5 months' },
  { value: 'recently', label: 'Recently' },
  { value: 'currently', label: 'Currently' },
] as const

type ConnectionTiming = (typeof options)[number]['value']

const questions = [
  { id: 'connection', prompt: 'When did you last feel truly connected to someone?' },
  { id: 'relationship', prompt: 'When were you last in a relationship?' },
  { id: 'date', prompt: 'When did you last go on a date?' },
  { id: 'kiss', prompt: 'When did you last share a kiss?' },
  { id: 'conversation', prompt: 'When did you last have a meaningful conversation?' },
  { id: 'quality-time', prompt: 'When did you last spend quality time with someone you care about?' },
] as const

type ResultCategory = 'no-hope' | 'hope' | 'congratulations'

const resultCategories: Record<ConnectionTiming, ResultCategory> = {
  never: 'no-hope',
  'last-five-months': 'hope',
  recently: 'hope',
  currently: 'congratulations',
}

const resultMessages: Record<ResultCategory, string> = {
  'no-hope': 'There is no hope — but this is just a playful quiz, not a prediction.',
  hope: 'There is hope!',
  congratulations: 'You sly dawg, you are loved',
}

const Survey = () => {
  const [answers, setAnswers] = useState<Partial<Record<(typeof questions)[number]['id'], ConnectionTiming>>>({})
  const [result, setResult] = useState('')

  const calculateLoneliness = () => {
    const categoryCounts: Record<ResultCategory, number> = {
      'no-hope': 0,
      hope: 0,
      congratulations: 0,
    }

    Object.values(answers).forEach((answer) => {
      if (answer) {
        categoryCounts[resultCategories[answer]] += 1
      }
    })

    const categoryPriority: ResultCategory[] = ['congratulations', 'hope', 'no-hope']
    const overallCategory = categoryPriority.reduce<ResultCategory>(
      (mostCommon, category) =>
        categoryCounts[category] > categoryCounts[mostCommon] ? category : mostCommon,
      'congratulations',
    )

    setResult(resultMessages[overallCategory])
  }

  const allQuestionsAnswered = questions.every((question) => answers[question.id])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-950 px-4 py-10 text-white">
      <section className="w-full max-w-2xl rounded-2xl bg-slate-900 p-6 shadow-xl sm:p-8">
        <h1 className="mb-3 text-center text-3xl font-bold">Loneliness Calculator</h1>
        <p className="mb-8 text-center text-slate-300">
          Answer each question, then calculate your results.
        </p>

        <div className="space-y-8">
          {questions.map((question, index) => {
            const answer = answers[question.id]

            return (
              <fieldset key={question.id} className="space-y-3">
                <legend className="mb-4 text-lg font-semibold">
                  {index + 1}. {question.prompt}
                </legend>
                {options.map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-700 p-4 hover:border-indigo-400"
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option.value}
                      checked={answer === option.value}
                      onChange={() => {
                        setAnswers((currentAnswers) => ({
                          ...currentAnswers,
                          [question.id]: option.value,
                        }))
                        setResult('')
                      }}
                      className="h-4 w-4 accent-indigo-500"
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </fieldset>
            )
          })}
        </div>

        <button
          type="button"
          onClick={calculateLoneliness}
          disabled={!allQuestionsAnswered}
          className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Calculate
        </button>
        {result && (
          <p role="status" className="mt-6 rounded-lg bg-slate-800 p-4 text-center text-lg">
            {result}
          </p>
        )}
      </section>
    </main>
  )
}

export default Survey
