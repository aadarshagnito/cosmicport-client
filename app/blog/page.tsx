// app/careers/page.tsx
import React from 'react'

import {BlogSection} from "../../components/blog/home"
export const metadata = {
  title: 'Careers — Cosmicport',
  description: 'Browse open roles at Cosmicport.',
}

export default function CareersPage() {
  return (
    // <div className="min-h-screen bg-black">
    //   <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
    //     <CareersShell />
    //   </main>
    // </div>
        <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
          <div className="fixed inset-0 z-0">
            {[...Array(120)].map((_, i) => (
              <div
                key={i}
                className="absolute bg-white rounded-full animate-pulse-small"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: `${Math.random() * 2 + 1}px`,
                  height: `${Math.random() * 2 + 1}px`,
                  opacity: Math.random() * 0.6 + 0.3,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${Math.random() * 4 + 2}s`,
                }}
              />
            ))}
          </div>
    
          <div className="relative z-10">
            <BlogSection/>
            
          </div>
        </div>
  )
}
