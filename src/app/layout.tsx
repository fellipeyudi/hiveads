
// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'


export const metadata: Metadata = {
  title: 'HiveAds Desktop',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#020617] antialiased">
        <AuthProvider>
          <div className="flex h-screen items-center justify-center p-4 bg-cover bg-center overflow-hidden">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}
