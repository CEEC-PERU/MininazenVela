"use client"

import type React from "react"

import { useState } from "react"
import { UserPlus, Mail, Lock, User, Eye, EyeOff } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface RegisterFormProps {
  onSuccess?: () => void;
  onNavigateToLogin?: () => void;
}

const RegisterForm = ({ onSuccess, onNavigateToLogin }: RegisterFormProps) => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validación básica
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden")
      return
    }

    setIsLoading(true)

    try {
      console.log("Registrando usuario:", { name, email, password })

      await new Promise((resolve) => setTimeout(resolve, 1500))

      if (onSuccess) onSuccess()
    } catch (err) {
      setError("Error al registrar. Por favor, inténtalo de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex justify-center bg-transparent px-0 py-10 md:py-14">
      <div className="w-full max-w-lg rounded-3xl bg-white/95 px-7 py-8 shadow-sm border border-slate-100">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#a6b7d1]/15 text-[#a6b7d1]">
            <UserPlus className="h-5 w-5" />
          </div>
          <p className="mb-1 text-[11px] font-medium tracking-[0.3em] uppercase text-slate-500">
            Crear nueva cuenta
          </p>
          <h2 className="text-xl font-light text-slate-900">Regístrate en Mininazen</h2>
          <p className="mt-1 text-xs text-slate-500">
            Guarda tus datos, sigue tus pedidos y recibe novedades suaves pensadas para ti.
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="name" className="block text-xs font-medium tracking-wide text-slate-700">
              Nombre completo
            </label>
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-3 text-slate-400">
                <User className="h-4 w-4" />
              </span>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                required
                className="h-10 rounded-full bg-slate-50/80 pl-9 text-sm"
              />
            </div>
          </div>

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
                placeholder="nombre@correo.com"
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
                placeholder="Mínimo 8 caracteres"
                required
                minLength={8}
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

          <div className="space-y-1">
            <label
              htmlFor="confirmPassword"
              className="block text-xs font-medium tracking-wide text-slate-700"
            >
              Confirmar contraseña
            </label>
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-3 text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <Input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repite tu contraseña"
                required
                minLength={8}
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

          <div className="mt-1 flex items-start gap-2 text-[11px] text-slate-600">
            <input
              type="checkbox"
              id="terms"
              required
              className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-[#a6b7d1] focus:ring-0"
            />
            <label htmlFor="terms" className="select-none">
              Acepto los{" "}
              <a href="#" className="font-medium text-[#b08b57] hover:text-[#9a7645]">
                Términos y Condiciones
              </a>
              {" "}y autorizo el uso de mis datos para comunicaciones relacionadas con Mininazen.
            </label>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="mt-2 h-10 w-full rounded-full bg-[#a6b7d1] text-sm font-medium tracking-wide text-slate-900 hover:bg-[#93a7c9]"
          >
            {isLoading ? "Creando cuenta..." : "Crear cuenta"}
          </Button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-4 text-center text-xs text-slate-600">
          <p className="mb-1">¿Ya tienes una cuenta?</p>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              if (onNavigateToLogin) {
                onNavigateToLogin()
              } else {
                document.dispatchEvent(
                  new CustomEvent("navigate", { detail: { page: "iniciar-sesion" } })
                )
              }
            }}
            className="font-medium text-[#b08b57] hover:text-[#9a7645]"
          >
            Iniciar sesión
          </button>
        </div>
      </div>
    </div>
  )
}

export default RegisterForm
