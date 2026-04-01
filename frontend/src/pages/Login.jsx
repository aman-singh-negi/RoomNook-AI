import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { login } from '../redux/slices/authSlice'
import { Eye, EyeOff, User, Lock, Sparkles } from 'lucide-react'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userType: 'student'
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await dispatch(login(formData)).unwrap()
      navigate('/dashboard')
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.div 
      className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="absolute inset-0 bg-hero-radiance opacity-30 blur-3xl"></div>
      <motion.div 
        className="max-w-md w-full space-y-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="glass-panel border-white/10 p-8"
          variants={itemVariants}
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.div 
            className="text-center mb-8"
            variants={itemVariants}
          >
            <motion.div 
              className="mx-auto w-16 h-16 bg-gradient-to-r from-emerald-500 to-champagne-500 rounded-2xl flex items-center justify-center mb-4 shadow-glow relative overflow-hidden"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
              <User className="h-8 w-8 text-ivory relative z-10" />
            </motion.div>
            <motion.h2 
              className="text-3xl font-display font-bold text-ivory mb-2"
              variants={itemVariants}
            >
              Welcome Back
            </motion.h2>
            <motion.p 
              className="text-ink-100/70"
              variants={itemVariants}
            >
              Sign in to your RoomNook AI account
            </motion.p>
          </motion.div>
        
          <motion.form 
            className="space-y-6" 
            onSubmit={handleSubmit}
            variants={itemVariants}
          >
          <motion.div 
            className="space-y-4"
            variants={containerVariants}
          >
            {/* User Type Selection */}
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-ink-100/80 mb-2 uppercase tracking-[0.2em]">
                I am a
              </label>
              <motion.div 
                className="flex space-x-4"
                variants={containerVariants}
              >
                <motion.label 
                  className="flex items-center cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  variants={itemVariants}
                >
                  <input
                    type="radio"
                    name="userType"
                    value="student"
                    checked={formData.userType === 'student'}
                    onChange={handleChange}
                    className="mr-2 accent-emerald-400"
                  />
                  <span className="text-ink-100/70">Student</span>
                </motion.label>
                <motion.label 
                  className="flex items-center cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  variants={itemVariants}
                >
                  <input
                    type="radio"
                    name="userType"
                    value="owner"
                    checked={formData.userType === 'owner'}
                    onChange={handleChange}
                    className="mr-2 accent-emerald-400"
                  />
                  <span className="text-ink-100/70">PG Owner</span>
                </motion.label>
                <motion.label 
                  className="flex items-center cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  variants={itemVariants}
                >
                  <input
                    type="radio"
                    name="userType"
                    value="admin"
                    checked={formData.userType === 'admin'}
                    onChange={handleChange}
                    className="mr-2 accent-emerald-400"
                  />
                  <span className="text-ink-100/70">Admin</span>
                </motion.label>
              </motion.div>
            </motion.div>

            {/* Email */}
            <motion.div variants={itemVariants}>
              <label htmlFor="email" className="block text-sm font-medium text-ink-100/80 mb-1 uppercase tracking-[0.2em]">
                Email address
              </label>
              <motion.div 
                className="mt-1 relative"
                whileFocus={{ scale: 1.02 }}
              >
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-ink-300" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="input pl-10"
                  placeholder="Enter your email"
                />
              </motion.div>
            </motion.div>

            {/* Password */}
            <motion.div variants={itemVariants}>
              <label htmlFor="password" className="block text-sm font-medium text-ink-100/80 mb-1 uppercase tracking-[0.2em]">
                Password
              </label>
              <motion.div 
                className="mt-1 relative"
                whileFocus={{ scale: 1.02 }}
              >
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-ink-300" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="input pl-10 pr-10"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer hover:opacity-70 transition-opacity"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-ink-300" />
                  ) : (
                    <Eye className="h-5 w-5 text-ink-300" />
                  )}
                </button>
              </motion.div>
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {error && (
              <motion.div 
                className="border border-red-400/40 bg-red-500/10 text-red-200 px-4 py-3 rounded-2xl"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

            <motion.div variants={itemVariants}>
              <motion.button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full cursor-pointer relative z-10 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="h-4 w-4" />
                    </motion.span>
                    Signing in...
                  </span>
                ) : (
                  'Sign in'
                )}
              </motion.button>
            </motion.div>

            <motion.div 
              className="text-center"
              variants={itemVariants}
            >
              <p className="text-sm text-ink-100/70">
                Don't have an account?{' '}
                <Link 
                  to="/register" 
                  className="font-medium text-emerald-200 hover:text-emerald-100 transition-colors"
                >
                  Create one now
                </Link>
              </p>
              <motion.a 
                href="#" 
                className="text-sm text-ink-100/50 hover:text-ink-100/70 mt-2 block"
                whileHover={{ scale: 1.05 }}
              >
                Forgot your password?
              </motion.a>
            </motion.div>
          </motion.form>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default Login
