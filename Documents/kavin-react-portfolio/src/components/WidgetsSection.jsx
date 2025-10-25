import { motion } from 'framer-motion'
import { useState } from 'react'

export default function WidgetsSection() {
  const [hoveredWidget, setHoveredWidget] = useState(null)

  const widgets = [
    {
      id: 1,
      title: "Smart Templates",
      description: "Save your own templates that your team can insert or use to generate content.",
      icon: "🎨",
      color: "from-blue-500 to-purple-600"
    },
    {
      id: 2,
      title: "Social and PDF Export",
      description: "Share your work as a high quality PDF or beautiful animated GIF.",
      icon: "📤",
      color: "from-green-500 to-teal-600"
    },
    {
      id: 3,
      title: "Themes & Branding",
      description: "Add your logo, and switch up colors, fonts and backgrounds to match your style.",
      icon: "🎯",
      color: "from-orange-500 to-red-600"
    },
    {
      id: 4,
      title: "Smart Canvas",
      description: "Drag widgets in a freeform canvas, then tidy up to snap elements into neat layouts.",
      icon: "🖼️",
      color: "from-purple-500 to-pink-600"
    },
    {
      id: 5,
      title: "Real-time Collaboration",
      description: "Work together live with shared editing, cursors, and team workspaces.",
      icon: "👥",
      color: "from-indigo-500 to-blue-600"
    },
    {
      id: 6,
      title: "Publish to Web",
      description: "Turn your work into a shareable link and track engagement and views.",
      icon: "🌐",
      color: "from-cyan-500 to-blue-600"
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
            Built for business.
            <br />
            <span className="text-blue-600">Feels like play.</span>
          </h2>
          <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Chronicle brings powerful new ways to create, made for serious use cases for fast-moving, collaborative teams.
          </p>
        </motion.div>

        {/* Widgets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {widgets.map((widget, index) => (
            <motion.div
              key={widget.id}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              onHoverStart={() => setHoveredWidget(widget.id)}
              onHoverEnd={() => setHoveredWidget(null)}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${widget.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Widget Icon */}
              <motion.div 
                className="text-4xl mb-6"
                animate={{ 
                  scale: hoveredWidget === widget.id ? 1.2 : 1,
                  rotate: hoveredWidget === widget.id ? 5 : 0
                }}
                transition={{ duration: 0.3 }}
              >
                {widget.icon}
              </motion.div>

              {/* Widget Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                  {widget.title}
                </h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                  {widget.description}
                </p>
              </div>

              {/* Hover Effect Border */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${widget.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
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
          <h3 className="text-4xl font-black text-gray-900 mb-6">
            Build polished outputs with widgets that come with
          </h3>
          <p className="text-2xl text-gray-600 mb-8">
            pixel perfect design, interactivity and motion out of the box.
          </p>
          <p className="text-xl text-gray-500">
            Zoom in, highlight, or isolate key elements and never lose your audience's attention.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
