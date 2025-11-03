'use client'
import { motion } from 'framer-motion'
import CTAForm from './CTAForm'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-b from-white via-blue-50 to-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full"
      >
        <div className="text-center mb-12">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Facturación Inteligente 
            <span className="text-blue-600"> para Emprendedores</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Olvídate del papeleo. Genera, gestiona y controla tus facturas de forma automática.
            Diseñado para hacer tu vida más fácil.
          </motion.p>
        </div>
        <CTAForm />
      </motion.div>
    </section>
  )
}