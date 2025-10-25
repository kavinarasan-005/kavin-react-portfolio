import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const images = [
  '/designs/poster1.jpg',
  '/designs/poster2.jpg',
  '/designs/poster3.jpg'
]

export default function ImageCarousel() {
  const [selected, setSelected] = useState(null)

  return (
    <div className='max-w-5xl mx-auto px-4 py-10 text-center'>
      <h2 className='text-2xl font-bold mb-6'>Design Gallery</h2>

      {/* Thumbnail Grid */}
      <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Thumbnail ${i}`}
            onClick={() => setSelected(src)}
            className='cursor-pointer object-cover h-40 w-full rounded shadow-md hover:scale-105 transition-transform duration-300'
          />
        ))}
      </div>

      {/* Full Image View with Animation */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className='fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50'
            onClick={() => setSelected(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selected}
              alt='Full image'
              className='max-w-full max-h-[90vh] rounded shadow-lg'
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
