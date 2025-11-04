import Link from 'next/link'

export default function Gracias() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white via-blue-50 to-white text-center px-6">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">
        ¡Gracias por unirte a <span className="text-blue-900">Facturalix</span>! 🎉
      </h1>

      <p className="text-gray-700 text-lg max-w-xl mb-6">
        Te has unido a la lista de espera para probar nuestra plataforma de automatización de facturas.  
        Pronto recibirás un correo con acceso anticipado y beneficios exclusivos.
      </p>

      <Link
        href="/"
        className="mt-4 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Volver al inicio
      </Link>

      {/* Google Ads Conversion Tracking */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            gtag('event', 'conversion', {
              'send_to': 'AW-17704044524/yTNZCIKlgrobEOyP-flB',
              'value': 1.0,
              'currency': 'EUR'
            });
          `,
        }}
      />
    </main>
  )
}