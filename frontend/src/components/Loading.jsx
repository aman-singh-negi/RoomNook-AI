import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Home, Sparkles, Zap, Star, Search, Utensils, Users } from 'lucide-react'

const Loading = ({ fullScreen = true, message = 'Crafting your experience...', onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [showContent, setShowContent] = useState(false)
  const [phase, setPhase] = useState(0) // 0: initial, 1: loading, 2: catching, 3: complete
  const [currentIcon, setCurrentIcon] = useState(0) // 0: Home, 1: Utensils, 2: Users
  const [showMagnifyingGlass, setShowMagnifyingGlass] = useState(false)
  const [isCatching, setIsCatching] = useState(false)
  
  // Debug: Log icon changes
  useEffect(() => {
    console.log('Current icon changed to:', currentIcon)
  }, [currentIcon])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 150, damping: 15 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 20)
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 20)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  useEffect(() => {
    setShowContent(true)
    setPhase(1)
    
    // Show magnifying glass immediately
    setShowMagnifyingGlass(true)
    
    // Icon transition sequence - continuously cycles through Home, Utensils, Users
    // Change icon every 1 second for faster, more visible transitions
    const iconSequence = setInterval(() => {
      setCurrentIcon((prev) => {
        const next = (prev + 1) % 3
        console.log('Icon changing from', prev, 'to', next)
        return next
      })
    }, 1000) // Change icon every 1 second to show scanning
    
    // Start the first transition after 1 second
    const startSequence = setTimeout(() => {
      setCurrentIcon(1) // Switch to Utensils to start the cycle
    }, 1000)
    
    // Smooth progress animation - Much slower for longer loading time
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          clearInterval(iconSequence)
          // Trigger catching animation
          setPhase(2)
          setIsCatching(true)
          // After catching animation, complete
          setTimeout(() => {
            setPhase(3)
            setTimeout(() => {
              if (onComplete) onComplete()
            }, 500)
          }, 2000) // 2 seconds for catching animation
          return 100
        }
        // Much slower increment for longer loading - Accelerate then decelerate
        const increment = prev < 30 ? 0.4 : prev < 80 ? 0.3 : 0.2
        return Math.min(prev + increment, 100)
      })
    }, 60)

    return () => {
      clearInterval(progressInterval)
      clearInterval(iconSequence)
      clearTimeout(startSequence)
    }
  }, [onComplete])

  const containerVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
    },
    exit: { 
      opacity: 0,
      scale: 1.1,
      filter: 'blur(30px)',
      transition: { 
        duration: 1,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  }

  // Advanced particle system
  const createParticle = (index, total) => {
    const colorType = index % 3 === 0 ? 'emerald' : index % 3 === 1 ? 'champagne' : 'emerald'
    return {
      size: 4 + (index % 3) * 2,
      delay: index * 0.1,
      duration: 3 + (index % 2) * 1,
      x: (index * 137.5) % 360, // Golden angle distribution
      y: (index * 200) % 100,
      color: colorType,
      gradient: colorType === 'emerald' 
        ? 'from-emerald-400/30 to-emerald-300/20' 
        : 'from-champagne-400/30 to-champagne-300/20'
    }
  }

  const particles = Array.from({ length: 24 }, (_, i) => createParticle(i, 24))

  return (
    <AnimatePresence>
      {fullScreen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          variants={containerVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {/* Multi-layer Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-midnight via-charcoal to-midnight">
            {/* Animated Gradient Mesh */}
            <motion.div
              className="absolute inset-0 opacity-40"
              style={{
                background: `
                  radial-gradient(circle at 20% 30%, rgba(16, 185, 129, 0.3) 0%, transparent 50%),
                  radial-gradient(circle at 80% 70%, rgba(203, 167, 102, 0.3) 0%, transparent 50%),
                  radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.2) 0%, transparent 70%)
                `
              }}
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />

            {/* Floating Orbs with 3D effect */}
            {[
              { size: 400, x: '20%', y: '20%', gradient: 'from-emerald-400/20 to-transparent', delay: 0 },
              { size: 350, x: '80%', y: '80%', gradient: 'from-champagne-400/20 to-transparent', delay: 2 },
              { size: 300, x: '50%', y: '10%', gradient: 'from-emerald-400/20 to-transparent', delay: 4 }
            ].map((orb, i) => (
              <motion.div
                key={i}
                className={`absolute rounded-full bg-gradient-to-br ${orb.gradient} blur-3xl`}
                style={{
                  width: orb.size,
                  height: orb.size,
                  left: orb.x,
                  top: orb.y,
                  transform: 'translate(-50%, -50%)'
                }}
                animate={{
                  x: [0, 60, -40, 0],
                  y: [0, 40, -30, 0],
                  scale: [1, 1.3, 0.9, 1],
                  opacity: [0.2, 0.4, 0.3, 0.2],
                }}
                transition={{
                  duration: 12 + i * 2,
                  repeat: Infinity,
                  delay: orb.delay,
                  ease: "easeInOut"
                }}
              />
            ))}

            {/* Geometric Grid Pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }}
              animate={{
                backgroundPosition: ['0 0', '50px 50px'],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Main Content Container with Parallax */}
          <motion.div
            className="relative z-10 flex flex-col items-center justify-center gap-12"
            style={{
              x: springX,
              y: springY,
            }}
          >
            {/* Advanced Particle System */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {particles.map((particle, i) => (
                <motion.div
                  key={i}
                  className={`absolute rounded-full bg-gradient-to-r ${particle.gradient}`}
                  style={{
                    width: particle.size,
                    height: particle.size,
                    left: `${particle.x}%`,
                    top: `${particle.y}%`,
                  }}
                  animate={{
                    y: [0, -100, 0],
                    x: [0, Math.sin(i) * 50, 0],
                    opacity: [0, 1, 0.5, 0],
                    scale: [0.5, 1.5, 1, 0.5],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: particle.duration,
                    repeat: Infinity,
                    delay: particle.delay,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>

            {/* Main Logo Container with 3D Effect */}
            <div className="relative" style={{ perspective: '1000px' }}>
              {/* Outer Glow Rings */}
              {[0, 1, 2].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute inset-0 rounded-[4rem] border-2"
                  style={{
                    borderColor: ring === 0 
                      ? 'rgba(16, 185, 129, 0.3)' 
                      : ring === 1 
                      ? 'rgba(203, 167, 102, 0.2)' 
                      : 'rgba(16, 185, 129, 0.15)',
                    transform: `translateZ(${-ring * 20}px) scale(${1 + ring * 0.1})`,
                  }}
                  animate={{
                    rotate: ring % 2 === 0 ? 360 : -360,
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    rotate: { duration: 15 + ring * 5, repeat: Infinity, ease: "linear" },
                    scale: { duration: 3 + ring, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 2 + ring, repeat: Infinity, ease: "easeInOut" }
                  }}
                />
              ))}

              {/* Central Logo with Morphing Effect */}
              <motion.div
                className="relative flex h-40 w-40 items-center justify-center rounded-[3rem] bg-gradient-to-br from-emerald-500 via-emerald-400 to-champagne-400 shadow-2xl backdrop-blur-xl border-2 border-white/30"
                style={{
                  transformStyle: 'preserve-3d',
                }}
                animate={{
                  rotateY: [0, 5, -5, 0],
                  rotateX: [0, 3, -3, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {/* Animated Shimmer Layers */}
                {[0, 1].map((layer) => (
                  <motion.div
                    key={layer}
                    className="absolute inset-0 rounded-[3rem] bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    style={{
                      transform: `skewX(-20deg) translateX(${layer * 50}%)`,
                    }}
                    animate={{
                      x: ['-200%', '200%'],
                    }}
                    transition={{
                      duration: 2 + layer,
                      repeat: Infinity,
                      delay: layer * 1,
                      ease: "linear"
                    }}
                  />
                ))}

                {/* Pulsing Inner Glow */}
                <motion.div
                  className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-white/20 to-transparent"
                  animate={{
                    opacity: [0.3, 0.7, 0.3],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />

                {/* Icon with Advanced Animation - Transitions between Home, Utensils, Users */}
                <div className="relative z-10 w-20 h-20 flex items-center justify-center overflow-visible" style={{ perspective: '500px' }}>
                  <AnimatePresence mode="wait" initial={false}>
                    {currentIcon === 0 && (
                      <motion.div
                        key="home"
                        initial={{ scale: 0.3, rotateY: -180, opacity: 0 }}
                        animate={isCatching ? {
                          scale: 1.3,
                          rotateY: 0,
                          opacity: 1,
                          filter: 'brightness(1.5) drop-shadow(0 0 20px rgba(16, 185, 129, 0.8))'
                        } : {
                          scale: 1,
                          rotateY: 0,
                          opacity: 1
                        }}
                        exit={{ 
                          scale: 0.3, 
                          rotateY: 180,
                          opacity: 0
                        }}
                        transition={isCatching ? {
                          duration: 0.8,
                          ease: "easeOut"
                        } : {
                          duration: 0.5, 
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                      >
                        <Home className="h-20 w-20 text-ivory drop-shadow-2xl" />
                      </motion.div>
                    )}
                    {currentIcon === 1 && (
                      <motion.div
                        key="utensils"
                        initial={{ scale: 0.3, rotateY: -180, opacity: 0 }}
                        animate={isCatching ? {
                          scale: 1.3,
                          rotateY: 0,
                          opacity: 1,
                          filter: 'brightness(1.5) drop-shadow(0 0 20px rgba(16, 185, 129, 0.8))'
                        } : {
                          scale: 1,
                          rotateY: 0,
                          opacity: 1
                        }}
                        exit={{ 
                          scale: 0.3, 
                          rotateY: 180,
                          opacity: 0
                        }}
                        transition={isCatching ? {
                          duration: 0.8,
                          ease: "easeOut"
                        } : {
                          duration: 0.5, 
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                      >
                        <Utensils className="h-20 w-20 text-ivory drop-shadow-2xl" />
                      </motion.div>
                    )}
                    {currentIcon === 2 && (
                      <motion.div
                        key="users"
                        initial={{ scale: 0.3, rotateY: -180, opacity: 0 }}
                        animate={isCatching ? {
                          scale: 1.3,
                          rotateY: 0,
                          opacity: 1,
                          filter: 'brightness(1.5) drop-shadow(0 0 20px rgba(16, 185, 129, 0.8))'
                        } : {
                          scale: 1,
                          rotateY: 0,
                          opacity: 1
                        }}
                        exit={{ 
                          scale: 0.3, 
                          rotateY: 180,
                          opacity: 0
                        }}
                        transition={isCatching ? {
                          duration: 0.8,
                          ease: "easeOut"
                        } : {
                          duration: 0.5, 
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                      >
                        <Users className="h-20 w-20 text-ivory drop-shadow-2xl" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {/* Catching Success Effect */}
                  {isCatching && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: [1, 1.5, 1],
                        opacity: [1, 0.5, 0]
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                      className="absolute inset-0 rounded-full border-4 border-emerald-400"
                      style={{
                        boxShadow: '0 0 30px rgba(16, 185, 129, 0.8), 0 0 60px rgba(16, 185, 129, 0.6)'
                      }}
                    />
                  )}
                </div>

                {/* Moving Magnifying Glass - Always Visible and Scanning */}
                <motion.div
                  className="absolute z-30"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isCatching ? {
                    // Catching animation - zoom in and center on the icon
                    opacity: 1,
                    scale: 1.5,
                    x: 0,
                    y: 0,
                    rotate: 0
                  } : {
                    opacity: 1, 
                    scale: 1,
                    x: [
                      -60, 60, -60, 60, -60, 60, -60, 0
                    ],
                    y: [
                      -60, -60, 60, 60, -60, -60, 60, 0
                    ],
                    rotate: [0, 25, -25, 25, -25, 0]
                  }}
                  transition={isCatching ? {
                    duration: 1,
                    ease: "easeOut"
                  } : {
                    x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                    y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.8, delay: 0.5 }
                  }}
                >
                  {/* Magnifying Glass Circle - Enhanced Visibility */}
                  <motion.div
                    className="relative w-32 h-32 rounded-full border-5 border-emerald-300 bg-black/40 backdrop-blur-lg shadow-2xl"
                    style={{
                      boxShadow: '0 0 40px rgba(16, 185, 129, 0.8), 0 0 80px rgba(16, 185, 129, 0.4), inset 0 0 30px rgba(255, 255, 255, 0.15)',
                      borderWidth: '5px',
                      borderColor: 'rgba(16, 185, 129, 0.9)'
                    }}
                    animate={isCatching ? {
                      boxShadow: [
                        '0 0 80px rgba(16, 185, 129, 1), 0 0 150px rgba(16, 185, 129, 0.8), inset 0 0 40px rgba(255, 255, 255, 0.3)',
                        '0 0 100px rgba(16, 185, 129, 1), 0 0 200px rgba(16, 185, 129, 1), inset 0 0 50px rgba(255, 255, 255, 0.4)',
                        '0 0 80px rgba(16, 185, 129, 1), 0 0 150px rgba(16, 185, 129, 0.8), inset 0 0 40px rgba(255, 255, 255, 0.3)',
                      ],
                      borderColor: [
                        'rgba(16, 185, 129, 1)',
                        'rgba(34, 197, 94, 1)',
                        'rgba(16, 185, 129, 1)',
                      ],
                      scale: [1, 1.1, 1]
                    } : {
                      boxShadow: [
                        '0 0 40px rgba(16, 185, 129, 0.8), 0 0 80px rgba(16, 185, 129, 0.4), inset 0 0 30px rgba(255, 255, 255, 0.15)',
                        '0 0 60px rgba(16, 185, 129, 1), 0 0 100px rgba(16, 185, 129, 0.6), inset 0 0 30px rgba(255, 255, 255, 0.25)',
                        '0 0 40px rgba(16, 185, 129, 0.8), 0 0 80px rgba(16, 185, 129, 0.4), inset 0 0 30px rgba(255, 255, 255, 0.15)',
                      ],
                      borderColor: [
                        'rgba(16, 185, 129, 0.9)',
                        'rgba(16, 185, 129, 1)',
                        'rgba(16, 185, 129, 0.9)',
                      ]
                    }}
                    transition={isCatching ? {
                      duration: 0.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    } : {
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {/* Glass Reflection - Enhanced */}
                    <motion.div
                      className="absolute inset-3 rounded-full bg-gradient-to-br from-white/50 via-white/20 to-transparent"
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />
                    
                    {/* Magnifying Glass Lens Effect - Enhanced Visual */}
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                      {/* Search Icon - Static and Clean */}
                      <motion.div
                        animate={{
                          scale: [1, 1.1, 1],
                          opacity: [0.6, 0.9, 0.6]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="relative"
                      >
                        <Search className="h-8 w-8 text-emerald-300/80" style={{ 
                          filter: 'drop-shadow(0 0 4px rgba(16, 185, 129, 0.6))',
                          strokeWidth: 2
                        }} />
                      </motion.div>
                      
                      {/* Scanning Ripple Effect */}
                      <motion.div
                        className="absolute inset-0 rounded-full border border-emerald-300/30"
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0, 0.5]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut"
                        }}
                      />
                    </div>

                    {/* Scanning Light Effect - Enhanced */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-emerald-300/40 to-transparent"
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                    />

                    {/* Outer Glow Ring */}
                    <motion.div
                      className="absolute -inset-2 rounded-full border-2 border-emerald-300/50"
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </motion.div>
                  
                  {/* Magnifying Glass Handle - Enhanced */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 w-2 h-16 bg-gradient-to-b from-emerald-300 to-emerald-500 rounded-full origin-top"
                    style={{
                      transform: 'translate(-50%, 0) rotate(45deg)',
                      transformOrigin: 'top center',
                      boxShadow: '0 0 15px rgba(16, 185, 129, 0.8), 0 0 30px rgba(16, 185, 129, 0.4)'
                    }}
                    animate={{
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.div>

                {/* Orbiting Sparkles */}
                {[...Array(6)].map((_, i) => {
                  const angle = (i * 60) * (Math.PI / 180)
                  const radius = 60
                  return (
                    <motion.div
                      key={i}
                      className="absolute"
                      style={{
                        x: Math.cos(angle) * radius,
                        y: Math.sin(angle) * radius,
                      }}
                      animate={{
                        rotate: 360,
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" },
                        opacity: { duration: 2, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }
                      }}
                    >
                      <Sparkles className="h-5 w-5 text-champagne-200" />
                    </motion.div>
                  )
                })}

                {/* Energy Waves */}
                {[0, 1, 2].map((wave) => (
                  <motion.div
                    key={wave}
                    className="absolute inset-0 rounded-full border-2 border-emerald-300/30"
                    style={{
                      scale: 1 + wave * 0.3,
                    }}
                    animate={{
                      scale: [1 + wave * 0.3, 1.5 + wave * 0.3, 1 + wave * 0.3],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: wave * 0.6,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </motion.div>
            </div>

            {/* Loading Text with Character Animation */}
            <AnimatePresence>
              {showContent && (
                <motion.div
                  className="flex flex-col items-center gap-8"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.5, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                >
                  <motion.h3 
                    className="font-display text-3xl md:text-4xl text-ivory tracking-[0.3em] uppercase relative"
                  >
                    {message.split('').map((char, i) => (
                      <motion.span
                        key={i}
                        className="inline-block"
                        initial={{ opacity: 0, y: 20, rotateX: -90 }}
                        animate={{ 
                          opacity: 1, 
                          y: 0, 
                          rotateX: 0,
                        }}
                        transition={{
                          delay: 0.7 + i * 0.05,
                          duration: 0.5,
                          ease: [0.34, 1.56, 0.64, 1]
                        }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    ))}
                    <motion.span
                      className="absolute -right-4 top-0 text-emerald-300"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      |
                    </motion.span>
                  </motion.h3>
                  
                  {/* Advanced Loading Dots */}
                  <div className="flex items-center gap-4">
                    {[0, 1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="relative"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 + i * 0.1, duration: 0.3 }}
                      >
                        <motion.div
                          className="h-4 w-4 rounded-full bg-gradient-to-br from-emerald-300 to-champagne-300 shadow-lg"
                          animate={{
                            y: [0, -20, 0],
                            scale: [1, 1.3, 1],
                            rotate: [0, 180, 360],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut"
                          }}
                        />
                        <motion.div
                          className="absolute inset-0 rounded-full bg-emerald-300 blur-md"
                          animate={{
                            opacity: [0, 0.8, 0],
                            scale: [1, 2, 1],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeOut"
                          }}
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Advanced Progress Bar */}
            <motion.div
              className="relative w-96 max-w-[90vw]"
              initial={{ opacity: 0, scaleX: 0.8 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              {/* Progress Track */}
              <div className="h-2 rounded-full bg-white/10 overflow-hidden backdrop-blur-sm border border-white/10 shadow-inner">
                {/* Progress Fill with Gradient */}
                <motion.div
                  className="h-full relative overflow-hidden"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-champagne-300 to-emerald-400"
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Shimmer Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  />

                  {/* Glow Effect */}
                  <motion.div
                    className="absolute inset-0 bg-emerald-300 blur-lg opacity-50"
                    animate={{
                      opacity: [0.3, 0.7, 0.3],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
              </div>

              {/* Progress Percentage with Animation */}
              <motion.div
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm font-bold text-emerald-200 tracking-wider"
                animate={{
                  scale: progress === 100 ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                {Math.round(progress)}%
              </motion.div>

              {/* Progress Milestones */}
              <div className="absolute -top-8 left-0 right-0 flex justify-between text-xs text-ink-100/50">
                {[0, 25, 50, 75, 100].map((milestone) => (
                  <motion.div
                    key={milestone}
                    className={`${progress >= milestone ? 'text-emerald-300' : ''}`}
                    animate={{
                      scale: progress >= milestone ? [1, 1.2, 1] : 1,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {milestone}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Completion Animation */}
            <AnimatePresence>
              {phase === 2 && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="text-6xl"
                    animate={{
                      scale: [0, 1.2, 1],
                      rotate: [0, 360],
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <Zap className="h-16 w-16 text-emerald-300" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Loading
