
// desktop-app\src\app\(auth)\login\page.tsx
'use client'

import { useState, useEffect } from 'react'
import { AppWindowLogin } from '@/components/layout/AppWindowLogin'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

const isElectron =
  typeof window !== 'undefined' &&
  !!(window as any).electronAPI?.windowControls

export default function LoginPage() {

  const { login } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [keepSignedIn, setKeepSignedIn] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (typeof document === 'undefined') return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(email, password)
    } catch (err: any) {
      setError(err.message ?? 'Erro ao entrar')
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (!isElectron) return
    (window as any).electronAPI?.windowControls?.close()
  }

  const handleMinimize = () => {
    if (!isElectron) return
    (window as any).electronAPI?.windowControls?.minimize()
  }

  const handleToggleMaximize = () => {
    if (!isElectron) return
    (window as any).electronAPI?.windowControls?.toggleMaximize()
  }

  return (
    <AppWindowLogin>
      <div className="no-drag flex h-full flex-col items-center">
        <div className="no-drag flex items-center gap-1.5 self-start rounded-full">
          <button
            type="button"
            onClick={handleClose}
            className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"
            aria-label="Fechar janela"
          />
          <button
            type="button"
            onClick={handleMinimize}
            className="h-2.5 w-2.5 rounded-full bg-[#febc2e]"
            aria-label="Minimizar janela"
          />
          <button
            type="button"
            onClick={handleToggleMaximize}
            className="h-2.5 w-2.5 rounded-full bg-[#28c840]"
            aria-label="Maximizar ou restaurar janela"
          />
        </div>
        {/* Logo + título */}
        <div className="flex flex-col items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white">
            <Image
              src="/logo-hive.svg"
              alt="Hive Logo"
              width={120}
              height={120}
              className="rounded-xl"
            />
          </div>

          <div className="text-center">
            <h1 className="text-[24px] leading-[28px] font-semibold text-slate-900">
              Acesse sua conta
            </h1>

            <p className="mt-2 max-w-[384px] text-[16px] leading-[28px] text-slate-600">
              Insira suas credenciais para gerenciar seus perfis.
            </p>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-4 text-[14px] leading-[16px] text-slate-600"
        >
          {/* E-mail */}
          <div className="flex flex-col gap-1.5">
            <div className="flex h-14 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4">
              <Image
                src="/icons/mail-01.svg"
                alt="Ícone de e-mail"
                width={20}
                height={20}
                className="shrink-0"
              />

              <input
                type="email"
                placeholder="Insira seu e-mail"
                className="
                  flex-1 border-0 bg-transparent
                  text-[14px] leading-[24px] text-slate-600
                  placeholder:text-slate-500
                  outline-none
                "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Senha */}
          <div className="flex flex-col gap-1.5">
            <div className="flex h-14 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4">
              <Image
                src="/icons/lock-01.svg"
                alt="Ícone de senha"
                width={20}
                height={20}
                className="shrink-0"
              />

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="
                  flex-1 border-0 bg-transparent
                  text-[14px] leading-[24px] text-slate-600
                  placeholder:text-slate-500
                  outline-none
                "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="shrink-0 p-1"
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                <Image
                  src="/icons/eye-01.svg"
                  alt=""
                  width={16}
                  height={16}
                />
              </button>
            </div>
          </div>

          {error && (
            <p className="text-[12px] leading-[16px] text-red-500">
              {error}
            </p>
          )}

          {/* Linha: Manter conectado / Esqueci a senha */}
          <div className="mt-1 flex items-center justify-between">
            {/* Checkbox custom */}
            <label
              htmlFor="keep-signed-in"
              className="inline-flex items-center gap-2 text-[14px] leading-[24px] text-slate-700"
            >
              {/* input “real” (acessível) */}
              <input
                id="keep-signed-in"
                type="checkbox"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
                className="peer sr-only"
              />

              {/* quadradinho 16x16 com borda Gray/300 */}
              <span
                className="inline-flex h-4 w-4 items-center justify-center
                  rounded-[4px] border border-[#D1D5DB] bg-white
                  peer-focus-visible:outline peer-focus-visible:outline-2
                  peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#FFB21A]
                  peer-checked:border-[#FFB21A] peer-checked:bg-[#FFB21A]
                  transition-colors"
              >
                {/* ícone de check – aparece só quando marcado */}
                <svg
                  viewBox="0 0 16 16"
                  className="h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
                  aria-hidden="true"
                >
                  <path
                    d="M12.8 4.3a.75.75 0 0 0-1.1-1L6.5 8.8 4.3 6.6a.75.75 0 0 0-1 1l2.75 2.75a.75.75 0 0 0 1.1 0l5.65-6.05z"
                    fill="currentColor"
                  />
                </svg>
              </span>

              <span>Manter conectado</span>
            </label>

            {/* Link “Esqueci a senha” permanece igual */}
            <button
              type="button"
              className="text-[14px] leading-[24px] font-semibold text-[#FFA500] hover:text-[#E68F00]"
              onClick={() => {
                // TODO: navegação para recuperação de senha
              }}
            >
              Esqueci a senha
            </button>
          </div>

          {/* Botão principal */}
          <button
            type="submit"
            disabled={loading}
            className="
              mt-3
              h-14
              rounded-xl
              bg-[#111111]
              text-[16px] leading-[24px]
              font-semibold text-white
              hover:bg-black
              disabled:opacity-60
            "
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>


        </form>
      </div >
    </AppWindowLogin >
  )
}
