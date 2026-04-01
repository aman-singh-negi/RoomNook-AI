import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  Compass,
  ShieldCheck,
  GaugeCircle,
  LineChart,
  Lamp,
  MessageCircle,
  Calendar,
  Crown
} from 'lucide-react'

const statHighlights = [
  { label: 'curated residences', value: '640+', accent: 'text-emerald-200' },
  { label: 'roommate stories', value: '1.2k', accent: 'text-champagne-200' },
  { label: 'mess ateliers', value: '310', accent: 'text-emerald-200' },
  { label: 'match accuracy', value: '97%', accent: 'text-champagne-200' }
]

const signatureFeatures = [
  {
    icon: GaugeCircle,
    title: 'Perfect Match Score™',
    description:
      'Live compatibility intelligence layers your lifestyle, cadence, culinary leanings, and financial comfort into a single intuitive score.',
    cta: { label: 'Explore the algorithm', href: '/perfect-match-score' }
  },
  {
    icon: ShieldCheck,
    title: 'Verified Habitat Vault',
    description:
      'Every PG is audit-tracked with provenance badges, 8-point safety checks, and dynamic availability feeds pushed by owners.',
    cta: { label: 'Browse verified spaces', href: '/pg-listings' }
  },
  {
    icon: Compass,
    title: 'Lifestyle Playbooks',
    description:
      'Curated roommate archetypes—from “Research Maven” to “Night Owl Creator”—match you with people who elevate your journey.',
    cta: { label: 'Find your cohort', href: '/roommate-finder' }
  }
]

const experienceStrands = [
  {
    title: 'The Arrival Ritual',
    items: [
      'Concierge onboarding with digital welcome kit',
      'Neighborhood immersion playlists + coffee guides',
      'Move-in day assistant and supply checklist'
    ]
  },
  {
    title: 'The Living Suite',
    items: [
      'Weekly vibe sync with your roommate collective',
      'Mess tasting passes & nutrition insights',
      'Hyperlocal events calendar powered by RoomNook'
    ]
  },
  {
    title: 'The Future Blueprint',
    items: [
      'Deposit tracker with smart savings nudges',
      'Landlord review ledger & trust badges',
      'Resonance score for your next upgrade'
    ]
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  show: { 
    opacity: 1, 
    transition: { 
      staggerChildren: 0.12,
      delayChildren: 0.2
    } 
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  show: { 
    opacity: 1, 
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}

const heroTextVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1]
    }
  })
}

const Home = () => {
  const titleWords = "A living experience sculpted around your".split(' ')
  const highlightWords = [
    { text: 'ambition', color: 'text-emerald-200' },
    { text: 'rhythm', color: 'text-champagne-200' },
    { text: 'taste', color: 'text-emerald-200' }
  ]

  return (
    <motion.div 
      className="relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-emerald-400/15 to-transparent blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-champagne-400/15 to-transparent blur-3xl"
          animate={{
            x: [0, -80, 0],
            y: [0, -40, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* HERO */}
      <motion.section 
        className="relative pt-40 pb-28 min-h-[90vh] flex items-center" 
        initial="hidden" 
        animate="show" 
        variants={containerVariants}
      >
        {/* Animated Gradient Overlay */}
        <motion.div 
          className="absolute inset-0 bg-hero-radiance opacity-70 mix-blend-screen"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />

        <div className="container relative z-10 flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            className="pill mb-8 flex items-center gap-2 relative"
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="h-3 w-3" />
            </motion.div>
            <span>Crafted for discerning students</span>
            <motion.div
              className="absolute inset-0 rounded-full bg-emerald-400/20 blur-xl"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Main Title with Word-by-Word Animation */}
          <motion.h1 
            className="max-w-5xl font-display text-4xl leading-tight text-ivory md:text-6xl lg:text-[4.5rem] lg:leading-[1.1] mb-4"
            variants={heroTextVariants}
          >
            <span className="inline-block">
              {titleWords.map((word, i) => (
                <motion.span
                  key={i}
                  className="inline-block mr-2"
                  custom={i}
                  variants={wordVariants}
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <br />
            <span className="inline-block mt-2">
              {highlightWords.map((word, i) => (
                <motion.span
                  key={i}
                  className={`inline-block mr-2 ${word.color} relative`}
                  custom={titleWords.length + i}
                  variants={wordVariants}
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400/30 to-champagne-400/30 blur-xl -z-10"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />
                  {word.text}
                </motion.span>
              ))}
            </span>
            <motion.span
              className="inline-block ml-2"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              .
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            className="mt-8 max-w-3xl text-base text-ink-100/70 md:text-lg leading-relaxed" 
            variants={itemVariants}
          >
            RoomNook curates thoughtful pairings between inspired students, verified residences, and
            culinary ateliers. Our{' '}
            <motion.span 
              className="text-emerald-200 font-semibold"
              whileHover={{ scale: 1.05 }}
            >
              Perfect Match Score™
            </motion.span>
            {' '}decodes alignment across lifestyle, budgets, and
            daily cadence—so you can live with momentum.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="mt-12 flex flex-col items-center gap-4 sm:flex-row" 
            variants={itemVariants}
          >
            <motion.div 
              whileHover={{ scale: 1.05, y: -2 }} 
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-emerald-400/30 to-champagne-400/30 blur-xl rounded-full"
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <Link to="/register" className="btn btn-primary relative z-10">
                Begin your atelier journey
              </Link>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, y: -2 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/chat" className="btn btn-secondary">
                Consult the AI concierge
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div 
            className="mt-20 grid w-full gap-6 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl sm:grid-cols-2 lg:grid-cols-4 relative overflow-hidden" 
            variants={containerVariants}
          >
            {/* Animated Background Gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-champagne-500/5 to-emerald-500/5"
              animate={{
                backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            
            {statHighlights.map((stat, index) => (
              <motion.div 
                key={stat.label} 
                className="flex flex-col items-center gap-3 relative z-10 group" 
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-champagne-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <motion.span 
                  className={`font-display text-4xl md:text-5xl ${stat.accent} relative z-10`}
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2 + index * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2
                  }}
                >
                  {stat.value}
                </motion.span>
                <span className="text-xs uppercase tracking-[0.35em] text-ink-100/60 relative z-10">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* SIGNATURE FEATURES */}
      <motion.section 
        className="section relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container flex flex-col gap-12">
          <motion.div 
            className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <motion.span 
                className="pill mb-4 inline-flex"
                whileHover={{ scale: 1.05 }}
              >
                Signature intelligence
              </motion.span>
              <h2 className="font-display text-3xl text-ivory md:text-4xl">
                Intelligence that choreographs how—and with whom—you live.
              </h2>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/pg-listings" className="btn btn-ghost">
                Discover the rooms
              </Link>
            </motion.div>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            {signatureFeatures.map((feature, index) => (
              <motion.article 
                key={feature.title} 
                className="floating-card h-full p-7 relative overflow-hidden group" 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-champagne-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <motion.div 
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/8 border border-white/10 relative z-10 group-hover:border-emerald-400/30 transition-colors"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="h-7 w-7 text-emerald-200" />
                </motion.div>
                <h3 className="font-display text-2xl text-ivory relative z-10">{feature.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-100/70 relative z-10">{feature.description}</p>
                <motion.div
                  className="mt-6 relative z-10"
                  whileHover={{ x: 4 }}
                >
                  <Link
                    to={feature.cta.href}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-emerald-200 group/link"
                  >
                    {feature.cta.label}
                    <motion.span
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                    </motion.span>
                  </Link>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* EXPERIENCE STRANDS */}
      <motion.section 
        className="section relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <motion.div 
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.span 
              className="pill inline-flex"
              whileHover={{ scale: 1.05 }}
            >
              Experience strands
            </motion.span>
            <h2 className="font-display text-ivory text-3xl md:text-4xl">
              Curated rituals from arrival to ascent.
            </h2>
            <p className="text-sm text-ink-100/65 leading-relaxed">
              A roadmap that evolves with you—from move-in day to graduation. Unlock personalized nudges,
              communal events, and culinary pairings with a single tap.
            </p>
            <div className="flex gap-3">
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/dashboard" className="btn btn-primary">
                  View your residency plan
                </Link>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/mess-listings" className="btn btn-secondary">
                  Taste the mess atelier
                </Link>
              </motion.div>
            </div>
            <div className="gradient-divider"></div>
            <div className="grid gap-5">
              {experienceStrands.map((strand, index) => (
                <motion.div 
                  key={strand.title} 
                  className="glass-panel p-6 relative overflow-hidden group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <h3 className="font-display text-xl text-emerald-100 relative z-10">{strand.title}</h3>
                  <ul className="mt-4 space-y-3 text-sm text-ink-100/70 relative z-10">
                    {strand.items.map((item, itemIndex) => (
                      <motion.li 
                        key={item} 
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: (index * 0.1) + (itemIndex * 0.05) }}
                      >
                        <motion.span 
                          className="mt-1.5 h-2 w-2 rounded-full bg-emerald-300 flex-shrink-0"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: itemIndex * 0.3 }}
                        />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="glass-panel flex flex-col justify-between p-8 relative overflow-hidden group"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-champagne-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
            <div className="flex flex-col gap-5 relative z-10">
              <motion.span 
                className="pill inline-flex"
                whileHover={{ scale: 1.05 }}
              >
                Live dashboard
              </motion.span>
              <h3 className="font-display text-2xl text-ivory">Pulse dashboard reimagined.</h3>
              <p className="text-sm text-ink-100/70 leading-relaxed">
                Keep your roommate vibe score, mess subscription, and payment milestones in one clean,
                cinematic space. Invite parents or mentors as trusted observers.
              </p>
              <motion.div 
                className="rounded-3xl border border-white/8 bg-white/4 p-5 relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-ink-100/60">
                  <span>Roommate alignment</span>
                  <motion.span 
                    className="text-emerald-200 font-semibold"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    92%
                  </motion.span>
                </div>
                <div className="mt-4 h-2.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div 
                    className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-champagne-300 to-emerald-300 relative overflow-hidden"
                    initial={{ width: 0 }}
                    whileInView={{ width: '92%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-ink-100/70">
                  <motion.div 
                    className="glass-panel border-white/5 p-3"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <span className="uppercase tracking-[0.3em] text-emerald-200">Mess</span>
                    <p className="mt-2 text-ink-50">Ayurvedic menu activated</p>
                  </motion.div>
                  <motion.div 
                    className="glass-panel border-white/5 p-3"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <span className="uppercase tracking-[0.3em] text-emerald-200">Host</span>
                    <p className="mt-2 text-ink-50">Deposit update: On track</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
            <motion.div
              whileHover={{ x: 4 }}
            >
              <Link to="/dashboard" className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-champagne-200 relative z-10">
                Open my pulse 
                <motion.span
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Crown className="h-4 w-4" />
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* COMMUNITY & CTA */}
      <motion.section 
        className="section relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="container grid gap-10 lg:grid-cols-[1fr_1fr]">
          <motion.div 
            className="glass-panel p-10 relative overflow-hidden group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
            <motion.span 
              className="pill mb-4 flex items-center gap-2 relative z-10"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <Calendar className="h-3 w-3" />
              </motion.div>
              The collective
            </motion.span>
            <h3 className="font-display text-3xl text-ivory relative z-10">Events, labs, late-night think tanks.</h3>
            <p className="mt-4 text-sm text-ink-100/70 leading-relaxed relative z-10">
              Join curated supper clubs, Figma jam sessions, finance clinics, and accountability cohorts.
              Residents receive invites tailored to their academic arc.
            </p>
            <div className="mt-8 grid gap-3 text-sm text-ink-100/70 relative z-10">
              {[
                { text: 'Studio Jam · Design your dream suite (Thursday, 8PM)', color: 'bg-emerald-300' },
                { text: 'Wellness Mess Crawl · Nutritionist-led tasting (Saturday, 11AM)', color: 'bg-champagne-300' },
                { text: 'Founder Fireside · Alumni investors Q&A', color: 'bg-emerald-300' }
              ].map((event, index) => (
                <motion.span 
                  key={index}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 4 }}
                >
                  <motion.span 
                    className={`h-2 w-2 rounded-full ${event.color}`}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  />
                  {event.text}
                </motion.span>
              ))}
            </div>
            <motion.div
              whileHover={{ x: 4 }}
              className="relative z-10"
            >
              <Link to="/chat" className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-emerald-200">
                Reserve your invitation 
                <motion.span
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <MessageCircle className="h-4 w-4" />
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            className="glass-panel flex flex-col justify-between p-10 relative overflow-hidden group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-champagne-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
            <div className="relative z-10">
              <motion.span 
                className="pill mb-4 inline-flex"
                whileHover={{ scale: 1.05 }}
              >
                Ready?
              </motion.span>
              <h3 className="font-display text-3xl text-ivory">
                Unlock the RoomNook Atelier. Living, by design.
              </h3>
              <p className="mt-4 text-sm text-ink-100/70 leading-relaxed">
                Start with your lifestyle blueprint and our AI concierge will curate roommates, mess
                experiences, and PGs that feel like an extension of your future self.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-4 md:flex-row relative z-10">
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald-400/30 to-champagne-400/30 blur-xl rounded-full"
                  animate={{
                    opacity: [0.4, 0.7, 0.4],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <Link to="/register" className="btn btn-primary relative z-10">
                  Create your blueprint
                </Link>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }} 
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/pg-listings" className="btn btn-secondary">
                  View curated stays
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  )
}

export default Home
