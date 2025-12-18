import { Advisors } from "@/components/Team/Advisors";
import { Team } from "@/components/Team/Hero copy";
import { Leaders } from "@/components/Team/Leaders";

export default function Page() {
    return (
        <div className="min-h-screen bg-black">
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
          
            <div className="relative z-10">
                <Team/>
                <Leaders />
                <Advisors />
            </div>
        </div>
    )
}