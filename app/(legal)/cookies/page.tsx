'use client'

import { motion } from 'framer-motion'

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="fixed inset-0 z-0">
        {[...Array(150)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse-small"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              opacity: Math.random() * 0.7 + 0.3,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 pt-32 pb-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="p-20 rounded-2xl bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg border border-white/40 hover:border-purple-500/50 transition-all duration-300 group shadow-lg min-h-[320px] md:min-h-[340px]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />

              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-6">
                Cookie Policy
              </h1>

              <p className="text-gray-300 mb-8 leading-relaxed">
                This page explains how cookies may be used on Cosmicport’s
                website.
              </p>

              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>
                  Cookies are small text files that help improve website
                  performance, functionality, and user experience.
                </p>

                <p>
                  Cosmicport may use basic cookies to understand website traffic
                  and enhance platform stability.
                </p>

                <p>
                  No personally identifiable information is stored through
                  cookies at this time.
                </p>

                <p>
                  Detailed cookie controls and preferences will be introduced as
                  our digital infrastructure matures.
                </p>

                <p className="pt-4 text-sm text-gray-400">
                  Questions about cookies? Contact{' '}
                  <span className="text-white font-medium">
                    contact@cosmicport.com
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
