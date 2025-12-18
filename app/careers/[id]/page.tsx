// 'use client'

//  import { useState } from 'react'
//  import { motion } from 'framer-motion'

//  type Section = {
//    title: string
//    items: string[]
//  }

//  type Props = {
//    title?: string
//    company?: string
//    location?: string
//    intro?: string
//    sections?: Section[]
//  }

//  export default function Page({

//    title = 'Turbomachinery Engineer – Launch Vehicle Design',
//    company = 'Cosmicport Space Technology Private Limited',
//    location = 'Thoothukudi, Tamil Nadu, India',
//    intro = `Cosmicport, a space technology startup, is building a launch vehicle tailored for small and medium-range satellites, in addition to advancing Earth Observation Satellites (EOS) designed for Sun-Synchronous Orbits (SSO) to serve commercial entities. Our cost-effective reusable launch vehicle provides precise and dependable launch solutions.`,
//    sections = [
//      {
//        title: 'Responsibilities',
//        items: [
//          'Design and develop turbomachinery components such as pumps, turbines, and compressors ensuring efficient and reliable rocket engine operation.',
//          'Undertake the complete process of designing, constructing, and testing turbopumps for liquid-fuelled rocket engines.',
//          'Execute aerodynamic and mechanical design and qualification of turbomachinery components.',
//          'Collaborate closely with engine leads to optimize turbomachinery and analyze experimental performance data.',
//          'Ensure thorough mechanical and Finite Element Analysis of turbopump systems.',
//        ],
//      },
//      {
//        title: 'Basic Qualifications',
//        items: [
//          'Bachelor’s, Master’s, or Ph.D. degree in Aerospace Engineering, Mechanical Engineering, or related field.',
//          '1+ years of experience in turbomachinery design or related research.',
//          'Hands-on experience with turbomachinery hardware.',
//          'Ability to work in a collaborative, multidisciplinary environment.',
//        ],
//      },
//      {
//        title: 'Preferred Skills',
//        items: [
//          'Experience with ANSYS (CFX, Mechanical), STAR-CCM+, Fine Turbo.',
//          'Strong understanding of aero-thermodynamics and fluid mechanics.',
//          'Experience with turbomachinery and engine testing.',
//          'Programming skills in Python or MATLAB.',
//        ],
//      },

//      {
//         title: 'How to Apply',
//         items: [
//          'Submit your resume highlighting relevant experience and projects.',
//          'Qualified candidates will be contacted for further evaluation.',
//          'Thogather,we will shape the future launch vechile technology and make a meaningfull impact on space exploration https:cosmicport.com/'
//        ],
//      },
//    ],
//  }: Props) {
//    /* ---------------- FORM STATE ---------------- */
//    const [formData, setFormData] = useState({
//      firstName: '',
//      lastName: '',
//      email: '',
//      subject: '',
//      message: '',
//      cv: null as File | null,
//    })

//    const handleChange = (
//      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//    ) => {
//      const { name, value } = e.target
//      setFormData(prev => ({ ...prev, [name]: value }))
//    }

//    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//      if (e.target.files && e.target.files[0]) {
//        setFormData(prev => ({ ...prev, cv: e.target.files![0] }))
//      }
//    }

//    const handleSubmit = (e: React.FormEvent) => {
//      e.preventDefault()

//      console.log('Application Submitted:', formData)
//      alert('Application submitted successfully!')

//      setFormData({
//        firstName: '',
//        lastName: '',
//        email: '',
//        subject: '',
//        message: '',
//        cv: null,
//      })
//    }

//    return (
//      <section className="relative py-20 overflow-hidden">
//        <div className="absolute inset-0 bg-black pointer-events-none" />

//        <div className="relative z-10 max-w-4xl mx-auto px-6">
//          {/* Title */}
//          <motion.h1
//            initial={{ opacity: 0, y: 20 }}
//            animate={{ opacity: 1, y: 0 }}
//            transition={{ duration: 0.6 }}
//            className="text-center text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-4  "
//          >
//            {title}
//          </motion.h1>

//          {/* Meta */}
//          <p className="text-center text-sm text-gray-400 mb-10">
//            {company} • {location}
//          </p>

//          {/* Job Card */}
//          <motion.div
//            initial={{ opacity: 0, y: 20 }}
//            whileInView={{ opacity: 1, y: 0 }}
//            viewport={{ once: true }}
//            transition={{ duration: 0.6 }}
//            className="bg-black/70 border border-white/10 rounded-xl p-8 text-gray-300"
//          >
//            {/* Intro */}
//            <p className="text-md leading-relaxed mb-8">{intro}</p>

//            {/* Sections */}
//            {sections.map((section, idx) => (
//              <div key={idx} className="mb-8">
//                <h3 className="text-2xl font-semibold text-white mb-3">
//                  {section.title}
//                </h3>
//                <ul className="space-y-2 text-sm">
//                  {section.items.map((item, i) => (
//                    <li key={i} className="flex gap-2">
//                      <span className="text-white/70">•</span>
//                      <span className="leading-relaxed">{item}</span>
//                    </li>
//                  ))}
//                </ul>
//              </div>
//            ))}

//            {/* ---------------- APPLY FORM ---------------- */}
//  <div className="mt-16 pt-12 border-t border-white/10">
//    <motion.h2
//      initial={{ opacity: 0, y: 20 }}
//      whileInView={{ opacity: 1, y: 0 }}
//      viewport={{ once: true }}
//      transition={{ duration: 0.6 }}
//      className="text-3xl font-bold text-center mb-10"
//    >
//      <span className="bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
//        Apply for this Position
//      </span>
//    </motion.h2>

//    <motion.form
//      onSubmit={handleSubmit}
//      initial={{ opacity: 0, y: 30 }}
//      whileInView={{ opacity: 1, y: 0 }}
//      viewport={{ once: true }}
//      transition={{ duration: 0.6 }}
//      className="
//        relative max-w-3xl mx-auto
//        p-6 md:p-10
//        rounded-3xl
//        bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5
//        backdrop-blur-lg
//        border border-white/40
//        hover:border-purple-500/50
//        transition-all duration-300
//        space-y-6
//      "
//    >
//      {/* Glow accents */}
//      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-700/10 via-purple-600/10 to-pink-700/10 blur-2xl -z-10" />

//      <div className="grid md:grid-cols-2 gap-4">
//        <div>
//          <label className="block text-xs font-semibold text-gray-100 mb-2">
//            First Name<span className="text-pink-500">*</span>
//          </label>
//          <input
//            type="text"
//            name="firstName"
//            required
//            value={formData.firstName}
//            onChange={handleChange}
//            placeholder="Enter your first name"
//            className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70"
//          />
//        </div>

//        <div>
//          <label className="block text-xs font-semibold text-gray-100 mb-2">
//            Last Name<span className="text-pink-500">*</span>
//          </label>
//          <input
//            type="text"
//            name="lastName"
//            required
//            value={formData.lastName}
//            onChange={handleChange}
//            placeholder="Enter your last name"
//            className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70"
//          />
//        </div>
//      </div>

//      <div>
//        <label className="block text-xs font-semibold text-gray-100 mb-2">
//          Email<span className="text-pink-500">*</span>
//        </label>
//        <input
//          type="email"
//          name="email"
//          required
//          value={formData.email}
//          onChange={handleChange}
//          placeholder="you@example.com"
//          className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70"
//        />
//      </div>

//      <div>
//        <label className="block text-xs font-semibold text-gray-100 mb-2">
//          Subject<span className="text-pink-500">*</span>
//        </label>
//        <input
//          type="text"
//          name="subject"
//          required
//          value={formData.subject}
//          onChange={handleChange}
//          placeholder="Application subject"
//          className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70"
//        />
//      </div>

//      <div>
//        <label className="block text-xs font-semibold text-gray-100 mb-2">
//          Message<span className="text-pink-500">*</span>
//        </label>
//        <textarea
//          name="message"
//          rows={4}
//          required
//          value={formData.message}
//          onChange={handleChange}
//          placeholder="Tell us why you're a great fit for this role"
//          className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70 resize-none"
//        />
//      </div>

//      <div>
//        <label className="block text-xs font-semibold text-gray-100 mb-2">
//          Upload CV / Resume<span className="text-pink-500">*</span>
//        </label>
//        <input
//          type="file"
//          accept=".pdf,.doc,.docx"
//          required
//          onChange={handleFileChange}
//          className="w-full text-sm text-gray-200
//            file:mr-4 file:rounded-full file:border-0
//            file:bg-gradient-to-r file:from-blue-700 file:via-purple-600 file:to-pink-700
//            file:px-4 file:py-2 file:text-white
//            hover:file:opacity-90"
//        />
//      </div>

//      <div className="pt-4">
//        <button
//          type="submit"
//          className="
//            w-full sm:w-auto
//            inline-flex items-center justify-center
//            px-8 py-3 rounded-full
//            bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700
//            text-sm font-semibold text-white
//            hover:shadow-lg hover:shadow-purple-500/40
//            transition-all duration-300
//          "
//        >
//          Submit Application
//        </button>
//      </div>
//    </motion.form>
//  </div>

//          </motion.div>
//        </div>
//      </section>
//    )
//  }
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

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

export default function Page({
  title = 'Turbomachinery Engineer – Launch Vehicle Design',
  company = 'Cosmicport Space Technology Private Limited',
  location = 'Thoothukudi, Tamil Nadu, India',
  intro = `Cosmicport, a space technology startup, is building a launch vehicle tailored for small and medium-range satellites, in addition to advancing Earth Observation Satellites (EOS) designed for Sun-Synchronous Orbits (SSO) to serve commercial entities. Our cost-effective reusable launch vehicle provides precise and dependable launch solutions.`,
  sections = [
    {
      title: 'Responsibilities',
      items: [
        'Design and develop turbomachinery components such as pumps, turbines, and compressors ensuring efficient and reliable rocket engine operation.',
        'Undertake the complete process of designing, constructing, and testing turbopumps for liquid-fuelled rocket engines.',
        'Execute aerodynamic and mechanical design and qualification of turbomachinery components.',
        'Collaborate closely with engine leads to optimize turbomachinery and analyze experimental performance data.',
        'Ensure thorough mechanical and Finite Element Analysis of turbopump systems.',
      ],
    },
    {
      title: 'Basic Qualifications',
      items: [
        'Bachelor’s, Master’s, or Ph.D. degree in Aerospace Engineering, Mechanical Engineering, or related field.',
        '1+ years of experience in turbomachinery design or related research.',
        'Hands-on experience with turbomachinery hardware.',
        'Ability to work in a collaborative, multidisciplinary environment.',
      ],
    },
    {
      title: 'Preferred Skills',
      items: [
        'Experience with ANSYS (CFX, Mechanical), STAR-CCM+, Fine Turbo.',
        'Strong understanding of aero-thermodynamics and fluid mechanics.',
        'Experience with turbomachinery and engine testing.',
        'Programming skills in Python or MATLAB.',
      ],
    },
  ],
}: Props) {
  /* ---------------- FORM STATE ---------------- */
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
    cv: null as File | null,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.files && e.target.files[0]) {
  //     setFormData(prev => ({ ...prev, cv: e.target.files[0] }))
  //   }
  // }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Application submitted successfully!')
  }

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-black pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-4"
        >
          {title}
        </motion.h1>

        <p className="text-center text-sm text-gray-400 mb-14">
          {company} • {location}
        </p>

        {/* ================= MAIN GRID ================= */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* -------- LEFT : JOB DETAILS -------- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-black/70 border border-white/10 rounded-xl p-8 text-gray-300"
          >
            <p className="text-md leading-relaxed mb-8">{intro}</p>

            {sections.map((section, idx) => (
              <div key={idx} className="mb-8">
                <h3 className="text-2xl font-semibold text-white mb-3">
                  {section.title}
                </h3>
                <ul className="space-y-2 text-sm">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-white/70">•</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>

          {/* -------- RIGHT : APPLY FORM -------- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-center mb-8">
              <span className="bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
                Apply for this Position
              </span>
            </h2>

            <form
              onSubmit={handleSubmit}
              className="relative p-6 md:p-10 rounded-3xl bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg border border-white/40 hover:border-purple-500/50 transition-all duration-300 space-y-6"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-700/10 via-purple-600/10 to-pink-700/10 blur-2xl -z-10" />

              <div className="grid md:grid-cols-2 gap-4">
                <input name="firstName" required onChange={handleChange} placeholder="First Name"
                  className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500/70" />
                <input name="lastName" required onChange={handleChange} placeholder="Last Name"
                  className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500/70" />
              </div>

              <input type="email" name="email" required onChange={handleChange} placeholder="Email"
                className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500/70" />

              <input name="subject" required onChange={handleChange} placeholder="Subject"
                className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500/70" />

              <textarea name="message" rows={4} required onChange={handleChange} placeholder="Why are you a great fit?"
                className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-500/70 resize-none" />

              <input type="file" required accept=".pdf,.doc,.docx"
                className="w-full text-sm text-gray-200 file:mr-4 file:rounded-full file:border-0 file:bg-gradient-to-r file:from-blue-700 file:via-purple-600 file:to-pink-700 file:px-4 file:py-2 file:text-white" />

              <button
                type="submit"
                className="w-full rounded-full px-8 py-3 bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 text-sm font-semibold text-white hover:shadow-lg hover:shadow-purple-500/40 transition-all"
              >
                Submit Application
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
