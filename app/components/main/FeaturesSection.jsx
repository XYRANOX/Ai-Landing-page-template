import React from 'react'
import { FaBolt, FaBrain, FaCamera, FaCogs, FaLock, FaUsers } from 'react-icons/fa'

const features = [
  {
    icon: <FaBrain />,
    title: "AI-Powered Core",
    desc: "Experience unmatched intelligence with advanced neural network processing.",
  },
  {
    icon: <FaCamera />,
    title: "Smart Photo Generation",
    desc: "Create and enhance photos instantly with our adaptive AI model.",
  },
  {
    icon: <FaBolt />,
    title: "Lightning Speed",
    desc: "Optimized rendering for real-time results without performance drops.",
  },
  {
    icon: <FaCogs />,
    title: "Seamless Integration",
    desc: "Integrate our API effortlessly into your own workflows and tools.",
  },
  {
    icon: <FaLock />,
    title: "Data Security",
    desc: "Your data is encrypted and handled with top-grade security standards.",
  },
  {
    icon: <FaUsers />,
    title: "Collaborative Tools",
    desc: "Work with your team in real-time and share AI-generated results easily.",
  },
]

const FeaturesSection = () => {
  return (
    <section className="w-full py-24 px-4 sm:px-6 lg:px-8 col-center gap-16 bg-[#050015]/60">
      <div className="text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          Core Features
        </h2>
        <p className="text-white/70 max-w-2xl mx-auto">
          Discover what makes our AI platform truly revolutionary — speed, creativity, and precision combined.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {features.map((feature, index) => (
          <div
            key={index}
            className="border border-t-purple-500 border-l-amber-400 p-4 rounded-xl col gap-4 border-green-500 transition-transform duration-300 hover:-translate-y-2 hover:bg-white/20"
          >
            <div className="flex items-center bg-white/20 py-2 px-3 rounded-xl gap-4">
              <div className="text-2xl bg-white/30 rounded-md p-2 text-green-500 " >
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
            </div>
            <p className="text-white/70 text-sm">{feature.desc}</p>
          </div>

        ))}
      </div>
    </section>
  )
}

export default FeaturesSection
