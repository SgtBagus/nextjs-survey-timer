'use client'

import { useRouter } from 'next/navigation'
import { useSurveySession } from '@/hooks/useSurveySession'
import { useEffect } from 'react'
import { Button, Card, CardActions, CardContent, Typography } from '@mui/material'

export default function EndPage() {
  const router = useRouter()

  const { finished, loading, restart } = useSurveySession()

  useEffect(() => {
    if (!loading && !finished) {
      router.push('/')
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading])

  const handelReset = () => {
    restart()
    router.push('/')
  }

  return (
    <Card className='w-full max-w-sm rounded-2xl shadow-xl'>
      <CardContent className='flex flex-col items-center gap-4 p-6 text-center'>
        <Typography variant='h5' fontWeight='bold' color='text.primary'>
          Survey Selesai 🎉
        </Typography>
        <Typography variant='body1' color='text.secondary'>
          Terima kasih sudah mengisi survey.
        </Typography>
      </CardContent>

      <CardActions className='flex justify-center p-6 pt-0'>
        <Button
          variant='contained'
          sx={{
            bgcolor: '#7C3AED',
            borderRadius: '12px',
            textTransform: 'none',
            px: 4,
            '&:hover': { bgcolor: '#6D28D9' }
          }}
          fullWidth
          onClick={handelReset}
        >
          Mulai Ulang
        </Button>
      </CardActions>
    </Card>
  )
}
