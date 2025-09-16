// Type Imports
import type { Metadata } from 'next'
import type { ChildrenType } from '@core/types'

// Style Imports
import '@/app/globals.css'
import { Poppins } from 'next/font/google'

// Third-party Imports
import 'react-perfect-scrollbar/dist/css/styles.css'

import Providers from './_components/theme/Providers'

export const metadata: Metadata = {
  title: '10 Question'
}

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
})

const RootLayout = async (props: ChildrenType) => {
  const { children } = props
  const direction = 'ltr'

  return (
    <html id='__next' lang='id' dir={direction}>
      <meta httpEquiv='Content-Security-Policy' content='upgrade-insecure-requests' />
      <body className='flex flex-auto flex-col min-bs-full is-full'>
        <div className={poppins.className}>
          <Providers>
            <div className='flex min-h-screen flex-col items-center justify-start bg-gradient-to-b from-purple-200 via-pink-100 to-white'>
              <div className='flex min-h-screen flex-col items-center justify-center p-6'>{children}</div>
            </div>
          </Providers>
        </div>
      </body>
    </html>
  )
}

export default RootLayout
