
// src/components/layout/AppWindowLogin.tsx
'use client'

import type { ReactNode } from 'react';

interface AppWindowLoginProps {
  children: ReactNode
}

export function AppWindowLogin({ children }: AppWindowLoginProps) {
  return (
    <div
      className="
        flex
        h-screen
        w-screen
        items-center
        justify-center
        bg-transparent
      "
    >
      {/* Frame externo (borda da janela) */}
      <div
        className="
          drag-region
          flex
          w-[464px]
          flex-col
          rounded-[24px]
          bg-[#F5F4F0]
          shadow-[0_18px_45px_rgba(15,23,42,0.20)]
          py-4               /* dá um respiro em cima/baixo */
        "
      >
        {/* Fundo interno com degradê + radius menor */}
        <div
          className="
            mx-2
            flex-1
            overflow-hidden
            rounded-[16px]
          "
          style={{
            backgroundImage:
              'radial-gradient(140% 140% at 50% 0%, #FFFEF8 0%, #FFFFFF 40%, #FFFFFF 80%)',
          }}
        >
          <div className="no-drag flex h-full flex-col px-6 py-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
