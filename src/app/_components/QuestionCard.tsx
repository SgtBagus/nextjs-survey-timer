'use client'

import {
  Card,
  CardContent,
  CardActions,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  Box
} from '@mui/material'
import { useSurveySession } from '@/hooks/useSurveySession'
import { QUESTION_LiSTS } from '@/config/questionConfig'
import { useRouter } from 'next/navigation'

export default function QuestionCard() {
  const router = useRouter()
  const { timeLeft, current, answers, question, selectAnswer, nextQuestion, disableTimer } = useSurveySession()

  const selected = answers[current] ?? ''
  const step = current + 1

  const handleNext = () => {
    nextQuestion()

    if (current === QUESTION_LiSTS.length - 1) {
      router.push('/end')
    }
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <>
      <Box className='mb-6 flex w-full max-w-sm gap-2'>
        {Array.from({ length: QUESTION_LiSTS.length }).map((_, index) => {
          const isAnswered = !!answers[index]
          const isCurrent = index === current

          return (
            <Box
              key={index}
              sx={{
                flex: 1,
                height: 6,
                borderRadius: 3,
                backgroundColor: isAnswered ? '#7C3AED' : isCurrent ? '#C4B5FD' : 'rgba(0,0,0,0.1)',
                transition: 'background-color 0.3s ease'
              }}
            />
          )
        })}
      </Box>

      {!disableTimer && (
        <Typography variant='body2' className='mb-2 text-sm font-semibold text-gray-600' align='center'>
          Sisa waktu: {formatTime(timeLeft)}
        </Typography>
      )}

      <Card className='w-[550px] rounded-2xl shadow-xl'>
        <CardContent className='flex flex-col gap-4'>
          <Typography variant='inherit' className='font-extrabold text-gray-700'>
            Q{step}
          </Typography>
          <Typography variant='h5' className='font-semibold text-gray-900'>
            {question.text}
          </Typography>

          <RadioGroup value={selected} onChange={({ target: { value } }) => selectAnswer(value)}>
            {question.options.map((opt, idx) => (
              <FormControlLabel
                key={idx}
                value={opt}
                control={<Radio sx={{ color: '#7C3AED', '&.Mui-checked': { color: '#7C3AED' } }} />}
                label={opt}
              />
            ))}
          </RadioGroup>
        </CardContent>

        <CardActions className='p-4'>
          <Button
            variant='contained'
            sx={{ bgcolor: '#7C3AED', borderRadius: '12px', textTransform: 'none' }}
            onClick={handleNext}
            disabled={!selected}
            fullWidth
          >
            {current === QUESTION_LiSTS.length - 1 ? 'Selesai' : 'Selanjutnya'}
          </Button>
        </CardActions>
      </Card>
    </>
  )
}
