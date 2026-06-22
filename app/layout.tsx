import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ARCHPRODUCTIONS | Extraordinary Experiences',
  description: 'ARCHPRODUCTIONS is an international experiential design and creative production studio crafting luxury brand experiences.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans text-[#F4EFE8] bg-[#0A0A0A] overflow-x-hidden selection:bg-[#C8A87D]/30 selection:text-white">
        {children}
      </body>
    </html>
  )
}
