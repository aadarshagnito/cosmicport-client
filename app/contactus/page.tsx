import ContactInfo from "@/components/contactus/ContactInfo"
import { ContactSection } from "@/components/contactus/ContactSection"

export const metadata = {
  title: 'Contact — Cosmicport',
  description: 'Browse open roles at Cosmicport.',
}

export default function ContactPage() {
  return (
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
        <ContactInfo />
        <ContactSection />
      </div>
    </div>
  )
}
