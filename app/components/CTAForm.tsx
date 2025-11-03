'use client'
import { createClient } from '@supabase/supabase-js'
import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function CTAForm() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const form = new FormData(e.currentTarget)
    const name = form.get('name')
    const email = form.get('email')

    try {
      const { error } = await supabase.from('leads').insert([{ name, email }])
      if (error) throw error
      setSubmitted(true)
    } catch (err) {
      console.error('❌ Error al registrar lead:', err)
      alert('Hubo un error al enviar el formulario. Por favor, inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted)
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-green-50 border border-green-200 rounded-3xl p-10 text-center shadow-xl max-w-3xl mx-auto backdrop-blur-xl"
      >
        <h3 className="text-3xl font-bold text-green-800 mb-4">¡Gracias por unirte a Facturalix! 🎉</h3>
        <p className="text-green-700 text-lg mb-3">
          Te has unido a la lista de espera para probar nuestra plataforma de automatización de facturas.
        </p>
        <p className="text-green-600">
          Pronto te daremos acceso anticipado con beneficios exclusivos para early adopters.
        </p>
      </motion.div>
    )

  return (
    <main className="relative flex flex-col items-center justify-start min-h-screen overflow-hidden">
      {/* Fondo dinámico */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-200 animate-gradient-x" />

      {/* Círculos decorativos */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-blue-300 opacity-20 rounded-full blur-3xl" />
      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-purple-400 opacity-20 rounded-full blur-3xl" />

      {/* Hero reducido */}
        <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center max-w-4xl mx-auto px-6 pt-6 pb-8 md:pt-10 md:pb-10"
        >
        <h1 className="text-5xl md:text-6xl font-extrabold text-blue-950 mb-4 drop-shadow-sm">
            Deja que Facturalix gestione tus facturas 💼
        </h1>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
            Facturalix recibe tus facturas por email, las analiza automáticamente y guarda los datos
            importantes para que tú te enfoques en lo que realmente importa: tu negocio.
        </p>
        </motion.section>

      {/* Formulario con efecto glass */}
      <motion.div
        id="form"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 p-8 md:p-10 rounded-3xl shadow-2xl max-w-3xl mx-auto bg-white/80 backdrop-blur-2xl border border-white/30"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-3">
            Automatiza la Gestión de tus Facturas 🤖
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mb-6">
            {[
              "📩 Recibe facturas directamente por email",
              "🧾 Procesa PDFs e imágenes automáticamente con IA",
              "💡 Extrae datos clave en segundos (proveedor, total, IVA, fecha)",
              "📊 Centraliza toda tu información contable"
            ].map((feature, i) => (
              <div
                key={i}
                className="flex items-start space-x-2 bg-white/60 p-4 rounded-lg shadow-sm border border-gray-200"
              >
                <span className="text-blue-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Tu nombre o el de tu empresa"
            className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200"
            required
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Tu correo de contacto"
            className="w-full px-5 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200"
          />
          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-indigo-700 hover:to-blue-700 transform hover:scale-[1.03] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-2xl"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Procesando...
              </span>
            ) : (
              'Quiero unirme a Facturalix  🚀'
            )}
          </button>
          <p className="text-center text-sm text-gray-500 mt-2">
            Descubre cómo automatizar tu contabilidad sin esfuerzo.
          </p>
        </form>
      </motion.div>
    </main>
  )
}