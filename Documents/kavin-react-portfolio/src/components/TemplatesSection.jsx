import { motion } from 'framer-motion'
import { useState } from 'react'

export default function TemplatesSection() {
  const [hoveredTemplate, setHoveredTemplate] = useState(null)

  const templates = [
    {
      id: 1,
      title: "Pitch deck",
      description: "Win over investors with a clear, compelling story of your vision.",
      number: "01",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "Sales proposal",
      description: "Close deals faster with polished, persuasive proposals.",
      number: "02",
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      title: "Product showcase",
      description: "Highlight your product's features and benefits in style.",
      number: "03",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 4,
      title: "Market report",
      description: "Share insights, trends, and analysis with beautiful clarity.",
      number: "04",
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: "Project plan",
      description: "Align your team with clear goals, priorities, and timelines.",
      number: "05",
      color: "from-indigo-500 to-blue-500"
    },
    {
      id: 6,
      title: "Portfolio",
      description: "Present your best work in a format that feels as good as it looks.",
      number: "06",
      color: "from-teal-500 to-green-500"
    },
    {
      id: 7,
      title: "Marketing strategy",
      description: "Outline your campaigns, channels, and playbook all in one place.",
      number: "07",
      color: "from-pink-500 to-rose-500"
    },
    {
      id: 8,
      title: "Employee onboarding",
      description: "Get new hires up to speed with an engaging intro to your company.",
      number: "08",
      color: "from-cyan-500 to-blue-500"
    },
    {
      id: 9,
      title: "Branding case study",
      description: "Showcase the thinking and impact behind your creative work.",
      number: "09",
      color: "from-violet-500 to-purple-500"
    }
  ]

  return (
    <section className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-8xl md:text-9xl font-black tracking-[-0.02em] leading-[0.9] text-gray-900 mb-8">
            Templates from the world's
            <br />
            best storytellers.
          </h2>
        </motion.div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              onHoverStart={() => setHoveredTemplate(template.id)}
              onHoverEnd={() => setHoveredTemplate(null)}
            >
              {/* Number Badge */}
              <div className={`absolute top-6 right-6 w-12 h-12 bg-gradient-to-br ${template.color} rounded-full flex items-center justify-center text-white font-bold text-lg`}>
                {template.number}
              </div>

              {/* Template Content */}
              <div className="pr-16">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                  {template.title}
                </h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                  {template.description}
                </p>
              </div>

              {/* Hover Effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${template.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Arrow Icon */}
              <motion.div 
                className="absolute bottom-6 right-6 text-gray-400 group-hover:text-gray-600 transition-colors"
                animate={{ 
                  x: hoveredTemplate === template.id ? 4 : 0,
                  scale: hoveredTemplate === template.id ? 1.1 : 1
                }}
                transition={{ duration: 0.3 }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="px-8 py-4 bg-gray-900 text-white rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start creating
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
