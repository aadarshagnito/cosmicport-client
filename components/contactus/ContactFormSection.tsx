
'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Upload } from 'lucide-react'

type Section = {
  title: string
  items: string[]
}

type Props = {
  title?: string
  company?: string
  location?: string
  intro?: string
  sections?: Section[]
}

export default function CryonixSection({
  title = 'Turbomachinery Engineer – Launch Vehicle Design',
  company = 'Cosmicport Space Technology Private Limited',
  location = 'Thoothukudi, Tamil Nadu, India',
  intro = `Cosmicport, a space technology startup, is building a launch vehicle tailored for small and medium-range satellites, in addition to advancing Earth Observation Satellites (EOS) designed for Sun-Synchronous Orbits (SSO).`,
  sections = [
    {
      title: 'Responsibilities',
      items: [
        'Design and develop turbomachinery components such as pumps, turbines, and compressors.',
        'Design, build, and test turbopumps for liquid-fuelled rocket engines.',
        'Execute aerodynamic and mechanical design and qualification.',
        'Collaborate with propulsion and engine teams.',
      ],
    },
    {
      title: 'Basic Qualifications',
      items: [
        'Bachelor’s / Master’s / Ph.D. in Aerospace or Mechanical Engineering.',
        '1+ years of turbomachinery experience.',
        'Hands-on hardware experience.',
      ],
    },
  ],
}: Props) {
  /* ---------------- FORM STATE ---------------- */
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
    cv: null as File | null,
  })

  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setForm(prev => ({ ...prev, cv: e.target.files![0] }))
    }
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    console.log('Application:', form)
    await new Promise(r => setTimeout(r, 1000))

    setSubmitting(false)
    setSubmitted(true)
    setForm({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: '',
      cv: null,
    })

    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section className="relative py-20 overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-4xl md:text-5xl font-bold text-white mb-4"
        >
          {title}
        </motion.h1>

        <p className="text-center text-gray-400 mb-12">
          {company} • {location}
        </p>

        {/* Job Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#0e0e10]/90 border border-white/10 backdrop-blur-md rounded-xl shadow-xl p-8 mb-16"
        >
          <p className="text-gray-300 mb-8">{intro}</p>

          {sections.map((section, i) => (
            <div key={i} className="mb-6">
              <h3 className="text-white font-semibold mb-2">{section.title}</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                {section.items.map((item, j) => (
                  <li key={j} className="flex gap-2">
                    <span>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* ---------------- APPLY FORM (SAME DESIGN AS CONTACT FORM) ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#0e0e10]/90 border border-white/10 backdrop-blur-md rounded-xl overflow-hidden shadow-xl"
        >
          {/* Neon accents */}
          <div className="absolute left-6 top-12 bottom-12 w-1.5 rounded-full bg-gradient-to-b from-cyan-400 to-purple-600 shadow-[0_0_18px_rgba(124,58,237,0.7)]" />
          <div className="absolute top-4 left-8 right-8 h-1.5 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

          <div className="p-6 md:p-10 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">
              Apply for this position
            </h2>

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={onChange}
                  placeholder="First Name"
                  required
                  className="input"
                />
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={onChange}
                  placeholder="Last Name"
                  required
                  className="input"
                />
              </div>

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="Email"
                required
                className="input"
              />

              <input
                name="subject"
                value={form.subject}
                onChange={onChange}
                placeholder="Subject"
                required
                className="input"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                rows={5}
                placeholder="Message"
                required
                className="input resize-none"
              />

              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  Upload CV / Resume
                </label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                  onChange={onFileChange}
                  className="w-full text-sm text-gray-300 file:mr-4 file:rounded-md file:border-0 file:bg-purple-600 file:px-4 file:py-2 file:text-white hover:file:bg-purple-700"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Submitting…' : 'Submit Application'}
              </button>

              {submitted && (
                <p className="text-green-400 text-sm mt-2">
                  Application submitted successfully!
                </p>
              )}
            </form>
          </div>
        </motion.div>
      </div>

      {/* Input style helper */}
      <style jsx>{`
        .input {
          width: 100%;
          border-radius: 0.375rem;
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #e5e7eb;
          padding: 0.6rem 0.75rem;
          font-size: 0.875rem;
          outline: none;
        }
        .input:focus {
          border-color: #8b5cf6;
          box-shadow: 0 0 0 1px #8b5cf6;
        }
      `}</style>
    </section>
  )
}
