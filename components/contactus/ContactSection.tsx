'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { SendHorizonal } from 'lucide-react'

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isHuman, setIsHuman] = useState(false)
  const [humanError, setHumanError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    subject: '',
    message: '',
    inquiryType: 'general',
  })

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setHumanError(null)

    if (!isHuman) {
      setHumanError('Please confirm you are not a robot.')
      return
    }

    setIsSubmitting(true)
    setIsSubmitted(false)
    // simulated submit
    await new Promise((resolve) => setTimeout(resolve, 800))

    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      company: '',
      subject: '',
      message: '',
      inquiryType: 'general',
    })
    setIsHuman(false)
    setTimeout(() => setIsSubmitted(false), 4000)
  }

  return (
    <section id="contactus" className="relative max-w-7xl mx-auto px-6 lg:px-8 mt-20">
      <div className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
            Leave us a Message
          </span>
        </h1>
        <p className="text-md md:text-lg text-gray-100 max-w-2xl mx-auto">
          Share your inquiries and thoughts to initiate a cosmic conversation
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 group-hover:from-blue-700/10 group-hover:via-pink-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />

          <form
            onSubmit={handleSubmit}
            className="relative p-6 md:p-8  bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-3xl border border-white/40 hover:border-purple-500/50 transition-all duration-300 group space-y-6 min-h-[520px]"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-100 mb-2">
                  First Name<span className="text-pink-500">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-100 mb-2">
                  Last Name<span className="text-pink-500">*</span>
                </label>
                <input
                  className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70 focus:border-transparent"
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter your last name"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-100 mb-2">
                Email<span className="text-pink-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70 focus:border-transparent"
                placeholder="you@company.com"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-100 mb-2">
                Subject<span className="text-pink-500">*</span>
              </label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70 focus:border-transparent"
                placeholder="How can we help?"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-100 mb-2">
                Message<span className="text-pink-500">*</span>
              </label>
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/70 focus:border-transparent resize-none"
                placeholder="Tell us about your mission, timeline, and any technical details you can share."
              />
            </div>

            {/* reCAPTCHA checkbox - now required */}
            <div className="flex items-start gap-3">
              <input
                id="notRobot"
                type="checkbox"
                checked={isHuman}
                onChange={() => {
                  setIsHuman((v) => {
                    if (v) setHumanError(null)
                    return !v
                  })
                }}
                className="w-4 h-4 rounded-sm focus:ring-2 focus:ring-purple-500/70 bg-black/60 border border-white/20"
              />
              <label htmlFor="notRobot" className="text-sm text-gray-200 select-none">
                I'm not a robot
              </label>
            </div>

            {humanError && <p className="text-xs text-red-300">{humanError}</p>}

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between mt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 text-sm font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending…' : 'Send Message'}
                <SendHorizonal className="w-4 h-4" />
              </button>
            </div>

            {isSubmitted && (
              <p className="text-xs text-green-300 mt-1">
                Thank you for reaching out — your message has been received.
              </p>
            )}
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <div className="relative rounded-3xl overflow-hidden border border-white/40 shadow-lg min-h-[520px] bg-black">
            {/* Map */}
            <iframe
              title="Cosmicport - Thoothukudi"
              src="https://www.google.com/maps?q=8.790222,78.124528&z=16&output=embed"
              className="
      w-full h-full min-h-[600px]
      invert-[1] hue-rotate-180
      pointer-events-none
      bg-black
    "
              style={{ border: 0 }}
            />
            <a
              href="https://www.google.com/maps?q=8.790222,78.124528"
              target="_blank"
              rel="noopener noreferrer"
              className=" absolute top-15 left-4 z-10 px-4 py-2 rounded-lg bg-black
              text-sm text-white font-medium transition-all">
              View larger map
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
// 'use client'

// import { motion } from 'framer-motion'
// import { SendHorizonal } from 'lucide-react'
// import { Formik, Form, Field, ErrorMessage } from 'formik'
// import * as Yup from 'yup'
// import emailjs from 'emailjs-com'
// import { useState } from 'react'

// const ContactSchema = Yup.object({
//   firstName: Yup.string().required('First name is required'),
//   lastName: Yup.string().required('Last name is required'),
//   email: Yup.string().email('Invalid email').required('Email is required'),
//   subject: Yup.string().required('Subject is required'),
//   message: Yup.string().min(10, 'Message is too short').required('Message is required'),
//   isHuman: Yup.boolean().oneOf([true], 'Please confirm you are not a robot'),
// })

// export function ContactSection() {
//   const [success, setSuccess] = useState(false)

//   return (
//     <section id="contactus" className="relative max-w-7xl mx-auto px-6 lg:px-8 mt-20">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.7 }}
//         className="text-center mb-16"
//       >
//         <h1 className="text-4xl md:text-6xl font-bold mb-4">
//           <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
//             Leave us a Message
//           </span>
//         </h1>
//         <p className="text-md md:text-lg text-gray-100 max-w-2xl mx-auto">
//           Share your inquiries and thoughts to initiate a cosmic conversation
//         </p>
//       </motion.div>

//       <div className="grid lg:grid-cols-2 gap-10 items-start">
//         {/* FORM */}
//         <motion.div
//           initial={{ opacity: 0, x: 40 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//         >
//           <Formik
//             initialValues={{
//               firstName: '',
//               lastName: '',
//               email: '',
//               subject: '',
//               message: '',
//               isHuman: false,
//             }}
//             validationSchema={ContactSchema}
//             onSubmit={(values, { resetForm, setSubmitting }) => {
//               setSuccess(false)

//               emailjs
//                 .send(
//                   'YOUR_SERVICE_ID',
//                   'YOUR_TEMPLATE_ID',
//                   values,
//                   'YOUR_PUBLIC_KEY'
//                 )
//                 .then(() => {
//                   setSuccess(true)
//                   resetForm()
//                 })
//                 .finally(() => setSubmitting(false))
//             }}
//           >
//             {({ isSubmitting }) => (
//               <Form className="relative p-6 md:p-8 bg-gradient-to-br from-blue-700/5 via-purple-600/5 to-pink-700/5 backdrop-blur-lg rounded-3xl border border-white/40 hover:border-purple-500/50 transition-all duration-300 space-y-6 min-h-[520px]">

//                 <div className="grid md:grid-cols-2 gap-4">
//                   <Field name="firstName" placeholder="First Name" className="input" />
//                   <Field name="lastName" placeholder="Last Name" className="input" />
//                 </div>

//                 <ErrorMessage name="firstName" component="p" className="error" />
//                 <ErrorMessage name="lastName" component="p" className="error" />

//                 <Field name="email" type="email" placeholder="Email" className="input" />
//                 <ErrorMessage name="email" component="p" className="error" />

//                 <Field name="subject" placeholder="Subject" className="input" />
//                 <ErrorMessage name="subject" component="p" className="error" />

//                 <Field
//                   as="textarea"
//                   name="message"
//                   rows={5}
//                   placeholder="Tell us about your mission..."
//                   className="input resize-none"
//                 />
//                 <ErrorMessage name="message" component="p" className="error" />

//                 <label className="flex items-center gap-2 text-sm text-gray-200">
//                   <Field type="checkbox" name="isHuman" />
//                   I'm not a robot
//                 </label>
//                 <ErrorMessage name="isHuman" component="p" className="error" />

//                 <button
//                   type="submit"
//                   disabled={isSubmitting}
//                   className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 text-sm font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
//                 >
//                   {isSubmitting ? 'Sending…' : 'Send Message'}
//                   <SendHorizonal className="w-4 h-4" />
//                 </button>

//                 {success && (
//                   <p className="text-xs text-green-300">
//                     Thank you — your message has been sent successfully.
//                   </p>
//                 )}
//               </Form>
//             )}
//           </Formik>
//         </motion.div>

//         {/* MAP (unchanged) */}
//         <motion.div
//           initial={{ opacity: 0, x: -40 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//         >
//           <div className="relative rounded-3xl overflow-hidden border border-white/40 shadow-lg min-h-[520px] bg-black">
//             <iframe
//               title="Cosmicport - Thoothukudi"
//               src="https://www.google.com/maps?q=8.790222,78.124528&z=16&output=embed"
//               className="w-full h-full min-h-[600px] invert-[1] hue-rotate-180 pointer-events-none"
//               style={{ border: 0 }}
//             />
//             <a
//               href="https://www.google.com/maps?q=8.790222,78.124528"
//               target="_blank"
//               className="absolute top-4 left-4 z-10 px-4 py-2 rounded-lg bg-black text-sm text-white"
//             >
//               View larger map
//             </a>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }
