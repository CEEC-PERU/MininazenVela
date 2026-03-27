"use client"

import type React from "react"

import { useState } from "react"
import { User, Lock, Mail, Eye, EyeOff } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface LoginFormProps {
  onSuccess?: () => void;
  // Nuevo prop para manejar la navegación al formulario de registro
  onNavigateToRegister?: () => void;
}

const LoginForm = ({ onSuccess, onNavigateToRegister }: LoginFormProps) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      // Aquí iría la lógica de autenticación real
      console.log("Iniciando sesión con:", { email, password })

      // Simular un retraso para mostrar el estado de carga
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Llamar a onSuccess si la autenticación es exitosa
      if (onSuccess) onSuccess()
    } catch (err) {
      setError("Error al iniciar sesión. Por favor, verifica tus credenciales.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex justify-center bg-transparent px-0 py-10 md:py-14">
      <div className="w-full max-w-lg rounded-3xl bg-white/95 px-7 py-8 shadow-sm border border-slate-100">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#a6b7d1]/15 text-[#a6b7d1]">
            <User className="h-5 w-5" />
          </div>
          <p className="mb-1 text-[11px] font-medium tracking-[0.3em] uppercase text-slate-500">
            Bienvenida de nuevo
          </p>
          <h2 className="text-xl font-light text-slate-900">Inicia sesión en Mininazen</h2>
          <p className="mt-1 text-xs text-slate-500">
            Accede a tus pedidos, direcciones guardadas y momentos de calma en cada compra.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="email" className="block text-xs font-medium tracking-wide text-slate-700">
              Correo electrónico
            </label>
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-3 text-slate-400">
                <Mail className="h-4 w-4" />
              </span>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className="h-10 rounded-full bg-slate-50/80 pl-9 text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="password" className="block text-xs font-medium tracking-wide text-slate-700">
              Contraseña
            </label>
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-3 text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="contraseña"
                required
                className="h-10 rounded-full bg-slate-50/80 pl-9 pr-9 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-slate-400 hover:text-slate-600"
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 text-xs">
            <button
              type="button"
              className="text-[11px] font-medium text-slate-500 hover:text-slate-700"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="mt-1 h-10 w-full rounded-full bg-[#a6b7d1] text-sm font-medium tracking-wide text-slate-900 hover:bg-[#93a7c9]"
          >
            {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
          </Button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-4 text-center text-xs text-slate-600">
          <p className="mb-1">¿Todavía no tienes cuenta?</p>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              if (onNavigateToRegister) {
                onNavigateToRegister()
              } else {
                document.dispatchEvent(
                  new CustomEvent("navigate", { detail: { page: "registrarse" } })
                )
              }
            }}
            className="font-medium text-[#b08b57] hover:text-[#9a7645]"
          >
            Crear una cuenta
          </button>
        </div>
      </div>
    </div>
  )
}

export default LoginForm
