import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Home, Users, MessageCircle, Bookmark, Search, Star, MapPin, Clock, TrendingUp } from 'lucide-react'
import { getPgListings, getBookmarks } from '../redux/slices/pgSlice'
import { getMessListings } from '../redux/slices/messSlice'
import Slider from '../components/Slider'

const StudentDashboard = () => {
  const { user } = useSelector((state) => state.auth)
  const { pgListings, bookmarks } = useSelector((state) => state.pg)
  const { messListings } = useSelector((state) => state.mess)
  const dispatch = useDispatch()

  useEffect(() => {
    // Load initial data
    dispatch(getPgListings({ limit: 6 }))
    dispatch(getBookmarks())
    dispatch(getMessListings({ limit: 3 }))
  }, [dispatch])

  const quickStats = [
    { label: 'Bookmarked PGs', value: bookmarks.filter(b => b.bookmark_type === 'pg').length, icon: Bookmark, color: 'blue' },
    { label: 'Saved Mess', value: bookmarks.filter(b => b.bookmark_type === 'mess').length, icon: Home, color: 'green' },
    { label: 'Perfect Matches', value: '12', icon: Star, color: 'yellow' },
    { label: 'AI Queries', value: '8', icon: MessageCircle, color: 'purple' }
  ]

  const containerVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { staggerChildren: 0.06 } }
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <motion.div 
      className="max-w-7xl mx-auto px-4 py-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Welcome Header */}
      <motion.div 
        className="glass-panel border-white/10 p-8 mb-8 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-champagne-500/20 to-emerald-500/20 opacity-50"></div>
        <motion.div 
          className="flex items-center justify-between relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <motion.h1 
              className="text-3xl font-display font-bold text-ivory mb-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Welcome back, {user?.name}!
            </motion.h1>
            <motion.p 
              className="text-ink-100/70 text-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              Find your perfect living situation with AI-powered recommendations
            </motion.p>
          </motion.div>
          <motion.div 
            className="hidden md:block"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
          >
            <motion.div 
              className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Home className="h-10 w-10 text-emerald-200" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8" 
        initial="hidden" 
        animate="show" 
        variants={containerVariants}
      >
        {quickStats.map((stat, index) => (
          <motion.div 
            key={index} 
            className="glass-panel border-white/10 p-6 relative overflow-hidden group" 
            variants={itemVariants}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-champagne-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <motion.div 
              className={`w-12 h-12 bg-gradient-to-br from-emerald-400/20 to-champagne-400/20 rounded-xl flex items-center justify-center mb-4 border border-white/10 relative z-10`}
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <stat.icon className="h-6 w-6 text-emerald-200" />
            </motion.div>
            <motion.div 
              className="text-2xl font-display font-bold text-ivory mb-1 relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              {stat.value}
            </motion.div>
            <div className="text-sm text-ink-100/70 relative z-10">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={itemVariants}>
          <Link 
            to="/pg-listings" 
            className="group glass-panel border-white/10 p-6 block relative overflow-hidden"
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <motion.div 
              className="w-12 h-12 bg-gradient-to-br from-emerald-400/20 to-champagne-400/20 rounded-xl flex items-center justify-center mb-4 border border-white/10 relative z-10"
              whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Search className="h-6 w-6 text-emerald-200" />
            </motion.div>
            <h3 className="text-lg font-display font-semibold mb-2 text-ivory relative z-10">Search PGs</h3>
            <p className="text-ink-100/70 text-sm relative z-10">Find verified PG accommodations near your campus</p>
          </Link>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Link 
            to="/chat" 
            className="group glass-panel border-white/10 p-6 block relative overflow-hidden"
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-champagne-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <motion.div 
              className="w-12 h-12 bg-gradient-to-br from-champagne-400/20 to-emerald-400/20 rounded-xl flex items-center justify-center mb-4 border border-white/10 relative z-10"
              whileHover={{ rotate: [0, 10, -10, 10, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <MessageCircle className="h-6 w-6 text-champagne-200" />
            </motion.div>
            <h3 className="text-lg font-display font-semibold mb-2 text-ivory relative z-10">AI Assistant</h3>
            <p className="text-ink-100/70 text-sm relative z-10">Get personalized recommendations using Perfect Match Score™</p>
          </Link>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Link 
            to="/mess-listings" 
            className="group glass-panel border-white/10 p-6 block relative overflow-hidden"
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <motion.div 
              className="w-12 h-12 bg-gradient-to-br from-emerald-400/20 to-champagne-400/20 rounded-xl flex items-center justify-center mb-4 border border-white/10 relative z-10"
              whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Home className="h-6 w-6 text-emerald-200" />
            </motion.div>
            <h3 className="text-lg font-display font-semibold mb-2 text-ivory relative z-10">Find Mess</h3>
            <p className="text-ink-100/70 text-sm relative z-10">Discover mess services with good ratings and reviews</p>
          </Link>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <Link 
            to="/roommate-listings" 
            className="group glass-panel border-white/10 p-6 block relative overflow-hidden"
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-champagne-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <motion.div 
              className="w-12 h-12 bg-gradient-to-br from-champagne-400/20 to-emerald-400/20 rounded-xl flex items-center justify-center mb-4 border border-white/10 relative z-10"
              whileHover={{ rotate: [0, 10, -10, 10, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Users className="h-6 w-6 text-champagne-200" />
            </motion.div>
            <h3 className="text-lg font-display font-semibold mb-2 text-ivory relative z-10">Find Roommates</h3>
            <p className="text-ink-100/70 text-sm relative z-10">Connect with compatible roommates based on lifestyle</p>
          </Link>
        </motion.div>
      </motion.div>

      {/* Featured PGs Slider */}
      <Slider
        title="Featured PGs"
        subtitle="Top-rated PG accommodations in your area"
        viewAllLink="/pg-listings"
        viewAllText="View All PGs"
        itemsPerView={{ mobile: 1, tablet: 2, desktop: 3 }}
        autoSlide={true}
        autoSlideInterval={4000}
        className="mb-8"
      >
        {pgListings.slice(0, 6).map((pg) => (
          <div key={pg.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
            <div className="relative">
              <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500 rounded-t-xl flex items-center justify-center">
                <Home className="h-16 w-16 text-white" />
              </div>
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span className="text-sm font-medium">{pg.avgRating || '4.5'}</span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">{pg.title}</h3>
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                <span className="text-sm truncate">{pg.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-600">₹{pg.rent_amount?.toLocaleString()}</span>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Top Mess Services Slider */}
      <Slider
        title="Top Mess Services"
        subtitle="Best-rated mess services near you"
        viewAllLink="/mess-listings"
        viewAllText="View All Mess"
        itemsPerView={{ mobile: 1, tablet: 2, desktop: 3 }}
        autoSlide={true}
        autoSlideInterval={5000}
        className="mb-8"
      >
        {messListings.slice(0, 6).map((mess) => (
          <div key={mess.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
            <div className="relative">
              <div className="h-48 bg-gradient-to-r from-green-400 to-emerald-500 rounded-t-xl flex items-center justify-center">
                <Home className="h-16 w-16 text-white" />
              </div>
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span className="text-sm font-medium">{mess.rating || '4.2'}</span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">{mess.name}</h3>
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                <span className="text-sm truncate">{mess.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-600">₹{mess.monthly_cost?.toLocaleString()}</span>
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Perfect Match Score Banner */}
      <motion.div 
        className="mt-8 glass-panel border-white/10 p-6 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-champagne-500/20 to-emerald-500/20"
          animate={{ 
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div 
          className="flex items-center justify-between relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <div>
            <h3 className="text-xl font-display font-bold mb-2 text-ivory">Perfect Match Score™</h3>
            <p className="text-ink-100/70">Find your ideal PG based on compatibility scoring algorithm</p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/perfect-match-score" 
              className="btn btn-primary inline-flex"
            >
              Calculate Score
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default StudentDashboard
