import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Sparkles, Instagram, Youtube, Twitter, ArrowUpRight, MapPin } from 'lucide-react'

const footerLinks = [
  {
    heading: 'Residency',
    links: [
      { label: 'Signature PG Curation', href: '/pg-listings' },
      { label: 'Mess Masterpieces', href: '/mess-listings' },
      { label: 'Roommate Atelier', href: '/roommate-finder' },
      { label: 'Compatibility Studio', href: '/compatibility-tester' }
    ]
  },
  {
    heading: 'Company',
    links: [
      { label: 'About RoomNook', href: '/' },
      { label: 'Careers', href: '#' },
      { label: 'Press & Media', href: '#' },
      { label: 'Sustainability', href: '#' }
    ]
  },
  {
    heading: 'Support',
    links: [
      { label: 'Help Centre', href: '#' },
      { label: 'Contact Concierge', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' }
    ]
  }
]

const social = [
  { label: 'Instagram', icon: Instagram, href: '#', color: 'text-champagne-200' },
  { label: 'YouTube', icon: Youtube, href: '#', color: 'text-emerald-200' },
  { label: 'Twitter', icon: Twitter, href: '#', color: 'text-emerald-100' }
]

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.footer 
      className="relative mt-24 bg-gradient-to-b from-midnight via-charcoal to-midnight/95 pt-24 pb-12 text-ink-200"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="absolute inset-x-0 -top-20 h-24 bg-hero-radiance opacity-60 blur-3xl pointer-events-none"></div>

      <div className="container">
        <motion.div 
          className="glass-panel mb-16 grid grid-cols-1 gap-10 px-8 py-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="flex flex-col gap-6 pr-0 lg:pr-10"
            variants={itemVariants}
          >
            <div>
              <motion.span 
                className="pill mb-3 inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
              >
                <Sparkles className="h-3 w-3" />
                The Habitat Atelier
              </motion.span>
              <h3 className="font-display text-3xl text-ivory">
                Tailored sanctuaries for <span className="text-emerald-200">students with ambition</span>.
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-ink-100/70">
              RoomNook curates living narratives, pairing discerning students with harmonious roommates,
              culinary ateliers, and trusted PG experiences. Our Perfect Match Score™ reveals the living
              ecosystem you didn't know you needed.
            </p>
            <div className="flex flex-wrap gap-3">
              {social.map(({ label, icon: Icon, href, color }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.28em] text-ink-100/70 transition-all duration-300 hover:bg-white/8 hover:border-white/20 hover:shadow-soft"
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Icon className={`h-4 w-4 ${color}`} />
                  {label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {footerLinks.map((group, groupIndex) => (
            <motion.div 
              key={group.heading} 
              className="flex flex-col gap-4"
              variants={itemVariants}
            >
              <h4 className="text-sm uppercase tracking-[0.32em] text-emerald-200/80">{group.heading}</h4>
              <ul className="flex flex-col gap-3 text-sm text-ink-100/70">
                {group.links.map((link, linkIndex) => (
                  <motion.li 
                    key={link.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (groupIndex * 0.1) + (linkIndex * 0.05) }}
                  >
                    <Link
                      to={link.href}
                      className="group inline-flex items-center gap-2 rounded-xl px-2 py-1.5 transition-all duration-300 hover:text-emerald-100 hover:bg-white/5"
                    >
                      <span>{link.label}</span>
                      <motion.span
                        initial={{ opacity: 0, x: -5 }}
                        whileHover={{ opacity: 1, x: 2, y: -2 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </motion.span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="flex flex-col gap-6 border-t border-white/10 pt-10 text-sm text-ink-100/60 md:flex-row md:items-center md:justify-between"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
            <span>© {new Date().getFullYear()} RoomNook Atelier. Crafted for modern student living.</span>
            <motion.span 
              className="flex items-center gap-2 text-emerald-100"
              whileHover={{ scale: 1.05 }}
            >
              <MapPin className="h-4 w-4" />
              Dehradun • Bengaluru • Pune
            </motion.span>
          </div>
          <motion.div 
            className="flex gap-3 text-xs uppercase tracking-[0.38em] text-ink-100/60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {['Live Intentionally', 'Curate Connections', 'Belong Here'].map((text, index) => (
              <motion.span
                key={text}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + (index * 0.1) }}
                whileHover={{ scale: 1.1, color: '#98f5e1' }}
              >
                {text}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.footer>
  )
}

export default Footer
