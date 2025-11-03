import Hero from './components/Hero'

export default function Home() {
  return (
    <main>
      <Hero />
      <footer className="text-center text-gray-500 text-sm pb-8">
        © 2025 Facturalix — Micro-SaaS de gestión inteligente de facturas
      </footer>
    </main>
  )
}