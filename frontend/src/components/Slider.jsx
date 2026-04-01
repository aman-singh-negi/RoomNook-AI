import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const Slider = ({ 
  children, 
  title, 
  subtitle, 
  viewAllLink, 
  viewAllText = "View All",
  itemsPerView = { mobile: 1, tablet: 2, desktop: 3 },
  className = "",
  showNavigation = true,
  autoSlide = false,
  autoSlideInterval = 5000
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerSlide, setItemsPerSlide] = useState(itemsPerView.desktop)
  const sliderRef = useRef(null)
  const intervalRef = useRef(null)

  // Handle responsive items per view
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      if (width < 768) {
        setItemsPerSlide(itemsPerView.mobile)
      } else if (width < 1024) {
        setItemsPerSlide(itemsPerView.tablet)
      } else {
        setItemsPerSlide(itemsPerView.desktop)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [itemsPerView])

  // Auto slide functionality
  useEffect(() => {
    if (autoSlide && React.Children.count(children) > itemsPerSlide) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex(prev => 
          prev >= React.Children.count(children) - itemsPerSlide 
            ? 0 
            : prev + 1
        )
      }, autoSlideInterval)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [autoSlide, autoSlideInterval, children, itemsPerSlide])

  const totalItems = React.Children.count(children)
  const maxIndex = Math.max(0, totalItems - itemsPerSlide)

  const goToPrevious = () => {
    setCurrentIndex(prev => prev === 0 ? maxIndex : prev - 1)
  }

  const goToNext = () => {
    setCurrentIndex(prev => prev >= maxIndex ? 0 : prev + 1)
  }

  const goToSlide = (index) => {
    setCurrentIndex(Math.min(index, maxIndex))
  }

  if (totalItems === 0) {
    return (
      <div className={`glass-panel p-6 ${className}`}>
        {title && (
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-ivory">{title}</h2>
              {subtitle && <p className="text-ink-100/70 text-sm mt-1">{subtitle}</p>}
            </div>
          </div>
        )}
        <div className="text-center py-8 text-ink-100/60">
          No items to display
        </div>
      </div>
    )
  }

  return (
    <div className={`glass-panel p-6 ${className}`}>
      {/* Header */}
      {title && (
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-ivory">{title}</h2>
            {subtitle && <p className="text-ink-100/70 text-sm mt-1">{subtitle}</p>}
          </div>
          {viewAllLink && (
            <a 
              href={viewAllLink} 
              className="text-emerald-200 hover:text-emerald-100 text-sm font-medium transition-colors"
            >
              {viewAllText}
            </a>
          )}
        </div>
      )}

      {/* Slider Container */}
      <div className="relative">
        <div 
          ref={sliderRef}
          className="overflow-hidden rounded-xl"
        >
          <motion.div 
            className="flex"
            animate={{ 
              x: `-${currentIndex * (100 / itemsPerSlide)}%`
            }}
            transition={{ 
              type: "spring", 
              stiffness: 300, 
              damping: 30 
            }}
            style={{ 
              width: `${(totalItems / itemsPerSlide) * 100}%`,
              display: 'flex'
            }}
          >
            {React.Children.map(children, (child, index) => (
              <motion.div 
                key={index}
                className="flex-shrink-0"
                style={{ width: `${100 / totalItems}%` }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="px-2">
                  {child}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Arrows */}
        {showNavigation && totalItems > itemsPerSlide && (
          <>
            <motion.button
              onClick={goToPrevious}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-ivory rounded-full p-2 shadow-glow z-10 backdrop-blur-sm border border-white/10"
              aria-label="Previous slide"
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>
            <motion.button
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-ivory rounded-full p-2 shadow-glow z-10 backdrop-blur-sm border border-white/10"
              aria-label="Next slide"
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </>
        )}

        {/* Dots Indicator */}
        {totalItems > itemsPerSlide && (
          <motion.div 
            className="flex justify-center mt-4 space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {Array.from({ length: maxIndex + 1 }, (_, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  index === currentIndex 
                    ? 'bg-emerald-300' 
                    : 'bg-white/20 hover:bg-white/30'
                }`}
                animate={{
                  width: index === currentIndex ? 24 : 8,
                  scale: index === currentIndex ? 1.2 : 1
                }}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Slider
