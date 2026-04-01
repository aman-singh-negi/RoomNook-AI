import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../redux/slices/authSlice'
import NotificationCenter from './NotificationCenter'
import {
  Home,
  User,
  LogOut,
  Menu,
  X,
  MessageSquare,
  Building2,
  Sparkles,
  Users,
  Compass
} from 'lucide-react'

const navLinks = [
  { href: '/pg-listings', label: 'Residences', icon: Building2 },
  { href: '/mess-listings', label: 'Curated Messes' },
  { href: '/roommate-finder', label: 'Roommate Lab', icon: Users },
  { href: '/compatibility-tester', label: 'Match Studio', icon: Sparkles }
]

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setProfileOpen(false)
  }, [location.pathname])

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  const renderLink = (link) => {
    const Icon = link.icon
    return (
      <motion.div
        key={link.href}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link
          to={link.href}
          className={`relative flex items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-300 ease-club ${
            isActive(link.href)
              ? 'text-emerald-200 bg-white/10 border border-white/15 shadow-soft'
              : 'text-ink-100/70 hover:text-emerald-100 hover:bg-white/5 hover:border-white/10'
          }`}
        >
          {Icon && (
            <motion.div
              animate={isActive(link.href) ? { rotate: [0, 360] } : {}}
              transition={{ duration: 2, repeat: isActive(link.href) ? Infinity : 0, ease: "linear" }}
            >
              <Icon className="h-4 w-4" />
            </motion.div>
          )}
          <span className="text-sm font-semibold tracking-[0.18em] uppercase">{link.label}</span>
          {isActive(link.href) && (
            <motion.span 
              className="absolute inset-x-6 -bottom-1 h-px gradient-divider"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-club ${
        scrolled ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-100'
      }`}
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <div
        className={`mx-auto mt-4 w-[94%] max-w-6xl rounded-[2.5rem] border border-white/[0.08] bg-white/[0.04] backdrop-blur-[22px] shadow-elegant transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-4'
        }`}
      >
        <div className="px-5">
          <div className="flex items-center justify-between gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/" className="flex items-center gap-3 text-ivory">
                <motion.div 
                  className="relative"
                  whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div 
                    className="absolute inset-0 rounded-2xl bg-emerald-500/35 blur-md"
                    animate={{
                      opacity: [0.5, 0.8, 0.5],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <motion.div 
                    className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-plum-500 shadow-glow"
                    whileHover={{ scale: 1.1 }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <Home className="h-5 w-5 text-ivory" />
                    </motion.div>
                  </motion.div>
                </motion.div>
                <div className="flex flex-col leading-tight">
                  <motion.span 
                    className="text-sm uppercase tracking-[0.55em] text-emerald-200/80"
                    animate={{
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    RoomNook
                  </motion.span>
                  <span className="font-display text-xl text-ivory">The Habitat Atelier</span>
                </div>
              </Link>
            </motion.div>

            <motion.nav 
              className="hidden lg:flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              {navLinks.map(renderLink)}
            </motion.nav>

            <div className="hidden lg:flex items-center gap-4">
              <Link to="/perfect-match-score" className="btn btn-ghost hidden xl:inline-flex">
                Vision
              </Link>

              {isAuthenticated && (
                <NotificationCenter />
              )}

              {isAuthenticated ? (
                <div className="relative" onMouseLeave={() => setProfileOpen(false)}>
                  <button
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-left transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-soft"
                    aria-haspopup="true"
                    onMouseEnter={() => setProfileOpen(true)}
                    onClick={() => setProfileOpen((p) => !p)}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-champagne-400/60 to-emerald-400/40 text-midnight font-semibold shadow-soft">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div className="flex flex-col text-xs uppercase tracking-[0.38em] text-emerald-100">
                      <span>{user?.name || 'Resident'}</span>
                      <span className="text-emerald-300/70">{user?.role || 'Member'}</span>
                    </div>
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        key="profile-dropdown"
                        initial={{ opacity: 0, scale: 0.95, y: -6 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -6 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                        className="absolute right-0 mt-3 min-w-[240px] origin-top-right rounded-3xl border border-white/10 bg-midnight/95 p-3 backdrop-blur-xl shadow-elegant"
                      >
                        <div className="flex flex-col gap-2 text-sm text-ink-100/80">
                          <Link
                            to="/dashboard"
                            className="rounded-2xl px-3 py-2 hover:bg-white/8 hover:text-emerald-100 transition-all duration-200 flex items-center justify-between"
                            onClick={() => setProfileOpen(false)}
                          >
                            Dashboard <Compass className="h-4 w-4 text-emerald-200" />
                          </Link>
                          <Link
                            to="/profile"
                            className="rounded-2xl px-3 py-2 hover:bg-white/8 hover:text-emerald-100 transition-all duration-200 flex items-center justify-between"
                            onClick={() => setProfileOpen(false)}
                          >
                            Profile <User className="h-4 w-4 text-emerald-200" />
                          </Link>
                          <Link
                            to="/chat"
                            className="rounded-2xl px-3 py-2 hover:bg-white/8 hover:text-emerald-100 transition-all duration-200 flex items-center justify-between"
                            onClick={() => setProfileOpen(false)}
                          >
                            AI Atelier <MessageSquare className="h-4 w-4 text-emerald-200" />
                          </Link>
                          <button
                            onClick={() => {
                              handleLogout()
                              setProfileOpen(false)
                            }}
                            className="rounded-2xl px-3 py-2 text-left text-champagne-200 hover:bg-white/5 transition-colors flex items-center justify-between"
                          >
                            Sign Out <LogOut className="h-4 w-4 text-champagne-200" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <>
                  <Link to="/login" className="btn btn-ghost inline-flex">
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-primary inline-flex">
                    Register
                  </Link>
                </>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-ivory transition-all duration-300 hover:bg-white/10 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              className="mt-4 px-5 lg:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="glass-panel overflow-hidden"
                initial={{ scale: 0.95, y: -10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="flex flex-col gap-3 p-4"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      variants={itemVariants}
                      custom={index}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm tracking-[0.38em] uppercase transition-all ${
                          isActive(link.href)
                            ? 'bg-white/10 text-emerald-100'
                            : 'text-ink-100/70 hover:bg-white/5'
                        }`}
                      >
                        <span>{link.label}</span>
                        {link.icon && (
                          <motion.div
                            animate={isActive(link.href) ? { rotate: 360 } : {}}
                            transition={{ duration: 1, repeat: isActive(link.href) ? Infinity : 0 }}
                          >
                            <link.icon className="h-4 w-4 text-emerald-200" />
                          </motion.div>
                        )}
                      </Link>
                    </motion.div>
                  ))}

                  <motion.div 
                    className="gradient-divider"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.2 }}
                  />

                  {isAuthenticated ? (
                    <motion.div 
                      className="flex flex-col gap-3"
                      variants={containerVariants}
                    >
                      {[
                        { to: '/dashboard', label: 'Dashboard' },
                        { to: '/chat', label: 'AI Atelier' }
                      ].map((item, index) => (
                        <motion.div
                          key={item.to}
                          variants={itemVariants}
                          custom={navLinks.length + index}
                        >
                          <Link
                            to={item.to}
                            onClick={() => setMobileMenuOpen(false)}
                            className="rounded-2xl px-4 py-3 text-sm tracking-[0.38em] uppercase text-emerald-100 bg-white/5 block"
                          >
                            {item.label}
                          </Link>
                        </motion.div>
                      ))}
                      <motion.div
                        variants={itemVariants}
                        custom={navLinks.length + 2}
                      >
                        <button
                          onClick={() => {
                            handleLogout()
                            setMobileMenuOpen(false)
                          }}
                          className="rounded-2xl px-4 py-3 text-sm tracking-[0.38em] uppercase text-champagne-200 bg-white/5 w-full text-left"
                        >
                          Sign Out
                        </button>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div 
                      className="flex flex-col gap-3"
                      variants={containerVariants}
                    >
                      <motion.div variants={itemVariants} custom={navLinks.length}>
                        <Link
                          to="/login"
                          onClick={() => setMobileMenuOpen(false)}
                          className="btn btn-ghost"
                        >
                          Login
                        </Link>
                      </motion.div>
                      <motion.div variants={itemVariants} custom={navLinks.length + 1}>
                        <Link
                          to="/register"
                          onClick={() => setMobileMenuOpen(false)}
                          className="btn btn-primary"
                        >
                          Register
                        </Link>
                      </motion.div>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

export default Navbar
