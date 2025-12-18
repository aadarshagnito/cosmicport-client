import './globals.css'
import React from 'react'
import { Metadata } from 'next'
import { Navigation } from '../components/common/Navigation'
import { Footer } from '../components/common/Footer'


export const metadata: Metadata = {
  title: 'Cosmicport',
  description: 'Launching the future — Cosmicport',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white">
        <Navigation />
        <main className='mt-5'>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}