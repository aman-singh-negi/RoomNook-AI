import React from 'react'
import { motion } from 'framer-motion'

const shimmerVariants = {
  animate: {
    x: ['-100%', '100%'],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: 'loop',
        duration: 1.5,
        ease: 'linear'
      }
    }
  }
}

export const SkeletonCard = ({ className = '' }) => (
  <div className={`glass-panel border-white/10 p-6 ${className}`}>
    <div className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        variants={shimmerVariants}
        animate="animate"
      />
      <div className="h-48 bg-white/5 rounded-xl mb-4"></div>
      <div className="h-4 bg-white/5 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-white/5 rounded w-1/2"></div>
    </div>
  </div>
)

export const SkeletonText = ({ lines = 3, className = '' }) => (
  <div className={`space-y-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <div key={i} className="relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          variants={shimmerVariants}
          animate="animate"
        />
        <div
          className={`h-4 bg-white/5 rounded ${
            i === lines - 1 ? 'w-3/4' : 'w-full'
          }`}
        ></div>
      </div>
    ))}
  </div>
)

export const SkeletonAvatar = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  }
  return (
    <div className={`relative overflow-hidden rounded-full ${sizes[size]} ${className}`}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        variants={shimmerVariants}
        animate="animate"
      />
      <div className="w-full h-full bg-white/5 rounded-full"></div>
    </div>
  )
}

export const SkeletonButton = ({ className = '' }) => (
  <div className={`relative overflow-hidden rounded-2xl ${className}`}>
    <motion.div
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      variants={shimmerVariants}
      animate="animate"
    />
    <div className="h-10 bg-white/5 rounded-2xl"></div>
  </div>
)

export const SkeletonList = ({ items = 5, className = '' }) => (
  <div className={`space-y-4 ${className}`}>
    {Array.from({ length: items }).map((_, i) => (
      <div key={i} className="flex items-center gap-4">
        <SkeletonAvatar size="md" />
        <div className="flex-1 space-y-2">
          <SkeletonText lines={1} />
          <SkeletonText lines={1} className="w-2/3" />
        </div>
      </div>
    ))}
  </div>
)

export const SkeletonGrid = ({ cols = 3, rows = 2, className = '' }) => (
  <div className={`grid grid-cols-${cols} gap-6 ${className}`}>
    {Array.from({ length: cols * rows }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
)

export default {
  Card: SkeletonCard,
  Text: SkeletonText,
  Avatar: SkeletonAvatar,
  Button: SkeletonButton,
  List: SkeletonList,
  Grid: SkeletonGrid
}

