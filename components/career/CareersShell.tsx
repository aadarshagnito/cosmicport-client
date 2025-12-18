'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import JobCard from './JobCard'

type Job = {
  id: string
  title: string
  location: string
  type: string
}

const JOBS: Job[] = [
  {
    id: '1',
    title: 'Turbomachinery Engineer – Launch Vehicle Design				',
    location: 'Thoothukudi, TN India',
    type: 'Full-time',
  },
  {
    id: '2',
    title: 'Aerodynamics Engineer',
    location: 'Thoothukudi, TN India',
    type: 'Full-time',
  },
  {
    id: '3',
    title: 'Structural Analysis Engineer',
    location: 'Thoothukudi, TN India',
    type: 'Full-time',
  },
  {
    id: '4',
    title: 'Propulsion Engineer – Design, Simulation, and Testing',
    location: 'Thoothukudi, TN India',
    type: 'Full-time',
  },
  {
    id: '5',
    title: 'Avionics Internship - Cosmicport',
    location: 'Thoothukudi, TN India',
    type: 'Internship',
  },
]

export default function CareersShell() {
  const [query, setQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All Job Type')
  const [selectedLocation, setSelectedLocation] = useState('All Job Location')

  const jobTypes = useMemo(() => ['All Job Type', ...Array.from(new Set(JOBS.map((j) => j.type)))], [])
  const jobLocations = useMemo(() => ['All Job Location', ...Array.from(new Set(JOBS.map((j) => j.location)))], [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return JOBS.filter((j) => {
      if (selectedType !== 'All Job Type' && j.type !== selectedType) return false
      if (selectedLocation !== 'All Job Location' && j.location !== selectedLocation) return false
      if (!q) return true
      return (
        j.title.toLowerCase().includes(q)
      )
    })
  }, [query, selectedType, selectedLocation])

  return (
    <section className="relative max-w-6xl mx-auto px-6 lg:px-8">

      <div className="text-center w-full mb-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <span className="block bg-gradient-to-r from-blue-700 via-purple-600 to-pink-700 bg-clip-text text-transparent">
            Careers
          </span>
        </h1>
      </div>
      <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-4 my-12">

        <div className="relative w-full md:w-96">
          <input
            aria-label="Search jobs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-full rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 pl-10 text-sm text-white placeholder-gray-400 
            focus:outline-none focus:ring-2 focus:ring-purple-500/70 focus:border-transparent"
          />
          <Search className="w-4 h-4 text-gray-300 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="flex gap-3 w-full md:w-auto">

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full md:w-auto rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white 
            focus:outline-none focus:ring-2 focus:ring-purple-500/70 focus:border-transparent"
          >
            {jobTypes.map((t) => (
              <option key={t} value={t} className="bg-black/90">
                {t}
              </option>
            ))}
          </select>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full md:w-auto rounded-xl bg-white/5 border border-white/30 px-3 py-2.5 text-sm text-white 
            focus:outline-none focus:ring-2 focus:ring-purple-500/70 focus:border-transparent"
          >
            {jobLocations.map((t) => (
              <option key={t} value={t} className="bg-black/90">
                {t}
              </option>
            ))}
          </select>

        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-20 text-gray-400">No roles found.</div>
        ) : (
          filtered.map((job) => <JobCard key={job.id} job={job} />)
        )}
      </div>
    </section>
  )
}
