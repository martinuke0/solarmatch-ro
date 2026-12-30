import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SolarMatch RO - Găsește instalatori solari',
  description: 'Leaduri calificate pentru instalatori solari în România. Cerere mare, ofertă limitată.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}
