'use client'

import { DISABlE_TIMER, QUESTION_LiSTS, SURVEY_DURATION, type QuestionType } from '@/config/questionConfig'
import { useEffect, useState } from 'react'

export function useSurveySession() {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [timeLeft, setTimeLeft] = useState(SURVEY_DURATION)
  const [finished, setFinished] = useState(false)

  const questions: QuestionType[] = QUESTION_LiSTS
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedAnswers = localStorage.getItem('answers')
    const savedIndex = localStorage.getItem('current')
    const savedTime = localStorage.getItem('time')
    const savedFinished = localStorage.getItem('finished')

    if (savedAnswers) setAnswers(JSON.parse(savedAnswers))
    if (savedIndex) setCurrent(parseInt(savedIndex, 10))
    if (savedTime) setTimeLeft(parseInt(savedTime, 10))
    if (savedFinished === 'true') setFinished(true)

    setLoading(false)
  }, [])

  useEffect(() => {
    if (loading) return
    localStorage.setItem('answers', JSON.stringify(answers))
    localStorage.setItem('current', current.toString())
    localStorage.setItem('time', timeLeft.toString())
    localStorage.setItem('finished', finished.toString())
  }, [answers, current, timeLeft, finished, loading])

  useEffect(() => {
    if (DISABlE_TIMER) return
    if (timeLeft <= 0) {
      setFinished(true)
      return
    }
    if (finished) return

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft, finished])

  const selectAnswer = (option: string) => {
    const newAnswers = [...answers]
    newAnswers[current] = option
    setAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(prev => prev + 1)
    } else {
      setFinished(true)
    }
  }

  const restart = () => {
    localStorage.clear()
    setAnswers([])
    setCurrent(0)
    setTimeLeft(SURVEY_DURATION)
    setFinished(false)
  }

  return {
    current,
    answers,
    timeLeft,
    finished,
    question: questions[current],
    selectAnswer,
    nextQuestion,
    restart,
    loading,
    disableTimer: DISABlE_TIMER
  }
}
