import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react'

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your RoomNook AI assistant. How can I help you find the perfect PG, roommate, or mess service today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  // No need to load external API script anymore

  // Auto scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const getContextualResponse = (userInput) => {
    const input = userInput.toLowerCase()
    
    // PG related queries
    if (input.includes('pg') || input.includes('paying guest') || input.includes('accommodation')) {
      if (input.includes('price') || input.includes('cost') || input.includes('budget')) {
        return "PG prices in Dehradun typically range from ₹3,000 to ₹15,000 per month depending on location, room type, and facilities. Single rooms cost more (₹6,000-₹15,000) while shared rooms are more affordable (₹3,000-₹8,000)."
      }
      if (input.includes('location') || input.includes('area') || input.includes('where')) {
        return "Popular PG areas in Dehradun include Clement Town, Rajpur Road, Dharampur, and Sahastradhara. These areas offer good connectivity to universities and tech parks with various amenities."
      }
      if (input.includes('facility') || input.includes('amenity') || input.includes('wifi') || input.includes('ac')) {
        return "Most PGs offer WiFi, RO water, food services, and security. Premium PGs also provide AC rooms, parking, laundry, and gym facilities. You can filter PGs by specific amenities on our listings page."
      }
      return "I can help you find the perfect PG! You can search by location, budget, room type, and facilities. Would you like to know about specific areas, prices, or amenities?"
    }
    
    // Roommate related queries
    if (input.includes('roommate') || input.includes('flatmate') || input.includes('sharing')) {
      if (input.includes('find') || input.includes('search') || input.includes('looking')) {
        return "You can find compatible roommates on our platform! We match based on lifestyle, preferences, and compatibility. Visit the roommate listings page to see profiles and connect with potential roommates."
      }
      if (input.includes('compatible') || input.includes('match') || input.includes('suitable')) {
        return "Our roommate matching considers factors like lifestyle, cleanliness preferences, noise tolerance, and daily routines. We help you find roommates who share similar values and living habits."
      }
      return "Looking for a roommate? I can help you find compatible roommates based on your preferences. You can filter by location, age, occupation, and lifestyle preferences."
    }
    
    // Mess related queries
    if (input.includes('mess') || input.includes('food') || input.includes('meal')) {
      if (input.includes('price') || input.includes('cost')) {
        return "Mess services in Dehradun typically cost ₹2,000-₹4,000 per month. Prices vary based on food type (veg/non-veg), meal frequency, and quality. Some messes offer flexible plans."
      }
      if (input.includes('vegetarian') || input.includes('veg') || input.includes('non-veg')) {
        return "You can find both vegetarian and non-vegetarian mess services. Many messes offer both options or specialize in one type. You can filter mess listings by food type preference."
      }
      return "I can help you find the perfect mess service! You can search by location, food type, price range, and meal timings. Most messes offer breakfast, lunch, and dinner with good quality food."
    }
    
    // General help
    if (input.includes('help') || input.includes('how') || input.includes('what')) {
      return "I'm your RoomNook AI assistant! I can help you with:\n• Finding PGs by location, price, and facilities\n• Connecting with compatible roommates\n• Discovering mess services\n• Understanding our Perfect Match Score™\n\nWhat would you like to know?"
    }
    
    // Greetings
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return "Hello! Welcome to RoomNook AI. I'm here to help you find the perfect accommodation, roommates, and mess services. How can I assist you today?"
    }
    
    // Default response
    return "I'm here to help you with PG accommodations, roommate matching, and mess services. You can ask me about locations, prices, facilities, or how to find the perfect match. What specific information do you need?"
  }

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    const currentInput = inputMessage
    setInputMessage('')
    setIsLoading(true)

    try {
      // Use backend API with Hugging Face integration
      const response = await fetch('http://localhost:5000/api/ai/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: currentInput
        })
      })

      if (response.ok) {
        const data = await response.json()
        
        const botMessage = {
          id: Date.now() + 1,
          text: data.message,
          sender: 'bot',
          timestamp: new Date()
        }

        setMessages(prev => [...prev, botMessage])
      } else {
        throw new Error('API request failed')
      }
    } catch (error) {
      console.error('Chat API error:', error)
      // Fallback to contextual responses
      const fallbackMessage = {
        id: Date.now() + 1,
        text: getContextualResponse(currentInput),
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, fallbackMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  if (!isOpen) {
    return (
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <motion.button
          onClick={() => setIsOpen(true)}
          className="relative w-14 h-14 bg-gradient-to-r from-emerald-500 to-champagne-500 text-ivory rounded-full shadow-glow flex items-center justify-center"
          aria-label="Open AI Assistant"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(16, 185, 129, 0.4)',
              '0 0 0 10px rgba(16, 185, 129, 0)',
              '0 0 0 0 rgba(16, 185, 129, 0)',
            ],
          }}
          transition={{
            boxShadow: {
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <MessageCircle className="h-6 w-6" />
          </motion.div>
        </motion.button>
      </motion.div>
    )
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed bottom-6 right-6 z-50 w-96 max-w-[90vw] h-[500px] max-h-[85vh] glass-panel border-white/10 rounded-3xl shadow-elegant flex flex-col overflow-hidden"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Header */}
        <motion.div
          className="bg-gradient-to-r from-emerald-500 to-champagne-500 text-midnight p-4 rounded-t-3xl flex items-center justify-between relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <div className="flex items-center relative z-10">
            <motion.div
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Bot className="h-5 w-5" />
            </motion.div>
            <div>
              <h3 className="font-display font-semibold">RoomNook AI</h3>
              <p className="text-xs text-midnight/70 flex items-center gap-1">
                <motion.span
                  className="w-2 h-2 bg-emerald-400 rounded-full"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                Online
              </p>
            </div>
          </div>
          <motion.button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/20 transition-colors relative z-10"
            aria-label="Close chat"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <X className="h-5 w-5" />
          </motion.button>
        </motion.div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index === messages.length - 1 ? 0.1 : 0 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`flex space-x-2 max-w-[80%] ${
                    message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <motion.div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === 'user'
                        ? 'bg-emerald-500'
                        : 'bg-gradient-to-r from-emerald-400 to-champagne-400'
                    }`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {message.sender === 'user' ? (
                      <User className="h-4 w-4 text-ivory" />
                    ) : (
                      <Bot className="h-4 w-4 text-ivory" />
                    )}
                  </motion.div>
                  <motion.div
                    className={`rounded-2xl px-4 py-2 ${
                      message.sender === 'user'
                        ? 'bg-emerald-500/20 text-emerald-100 border border-emerald-400/30'
                        : 'bg-white/5 text-ink-100 border border-white/10'
                    }`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-emerald-200/70' : 'text-ink-100/50'
                    }`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        
          {isLoading && (
            <motion.div
              className="flex justify-start"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="bg-white/5 border border-white/10 p-3 rounded-2xl max-w-[80%]">
                <div className="flex items-center space-x-2">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    <Bot className="h-4 w-4 text-emerald-200" />
                  </motion.div>
                  <div className="flex space-x-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 bg-emerald-300 rounded-full"
                        animate={{
                          y: [0, -8, 0],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.2,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        
        <div ref={messagesEndRef} />
      </div>

        {/* Input */}
        <motion.div
          className="p-4 border-t border-white/10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex space-x-2">
            <motion.input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about PGs, roommates, or mess services..."
              className="input flex-1"
              disabled={isLoading}
              whileFocus={{ scale: 1.02 }}
            />
            <motion.button
              onClick={sendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="btn btn-primary p-3 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Send message"
              whileHover={{ scale: isLoading ? 1 : 1.05 }}
              whileTap={{ scale: isLoading ? 1 : 0.95 }}
            >
              <motion.div
                animate={isLoading ? { rotate: 360 } : {}}
                transition={{ duration: 1, repeat: isLoading ? Infinity : 0, ease: 'linear' }}
              >
                <Send className="h-4 w-4" />
              </motion.div>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ChatBot
