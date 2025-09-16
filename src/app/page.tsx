'use client'

import { useRouter } from 'next/navigation'
import QuestionCard from './_components/QuestionCard'
import { useSurveySession } from '@/hooks/useSurveySession'
import { useEffect } from 'react'

const Page = () => {
  const router = useRouter()
  const { finished, loading } = useSurveySession()

  useEffect(() => {
    if (!loading && finished) {
      router.push('/end')
    }
  }, [finished, loading, router])

  if (loading) return null

  return <QuestionCard />
}

export default Page
