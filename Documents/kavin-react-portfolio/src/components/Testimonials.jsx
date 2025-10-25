import { motion } from 'framer-motion'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "I've tried many AI presentation tools, but Chronicle really stands out for me. It's fast and easy to create beautifully designed slides.",
      author: "Ravi Mehta",
      role: "Ex-CPO at Tinder",
      avatar: "RM"
    },
    {
      id: 2,
      quote: "Playing with Chronicle and I'm very impressed. One of my favorite parts of being a designer is finding a product with A+ design details. Chronicle is absurdly good.",
      author: "Ridd 🤿",
      role: "Dive Club",
      avatar: "R"
    },
    {
      id: 3,
      quote: "Remarkable.",
      author: "Guillermo Rauch",
      role: "Vercel",
      avatar: "GR"
    },
    {
      id: 4,
      quote: "Gave my first presentation with Chronicle yesterday and the team (including myself) were absolutely floored. Now multiple pods are already using Chronicle (within 24 hrs!!)",
      author: "Karim Saleh",
      role: "Senior Product Designer",
      avatar: "KS"
    },
    {
      id: 5,
      quote: "You know a product is great when your gut reaction is I won't tell anyone about this it will be my unfair advantage (but then you tell everyone it's @Chronicle_HQ)",
      author: "Yadin Soffer",
      role: "via Twitter",
      avatar: "YS"
    },
    {
      id: 6,
      quote: "Chronicle's changed the way we approach case studies at Product Marketing Alliance (and we do a lot!). Anything I avoid starting because the formatting is a pain, I use Chronicle.",
      author: "Richard King",
      role: "Product Marketing Alliance",
      avatar: "RK"
    }
  ]

  return (
    <section className="py-24 px-6 md:px-12 bg-white">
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
            Loved by world-class founders,
            <br />
            strategists, designers and teams.
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="group relative bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-500 border border-gray-100"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              {/* Quote */}
              <div className="mb-6">
                <p className="text-lg text-gray-700 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="bg-gray-50 rounded-2xl p-12 max-w-4xl mx-auto">
            <h3 className="text-4xl font-black text-gray-900 mb-6">
              You know a product is great when your gut reaction is I won't tell anyone about this it will be my unfair advantage
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              (but then you tell everyone it's @Chronicle_HQ)
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-sm">
                YS
              </div>
              <div>
                <div className="font-semibold text-gray-900">Yadin Soffer</div>
                <div className="text-sm text-gray-500">via Twitter</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
