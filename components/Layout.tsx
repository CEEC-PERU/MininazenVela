"use client"

import type React from "react"
import { useState } from "react"
import Header from "./header"
import Footer from "./footer"
import { useRouter } from "next/navigation"
import { CartProvider } from "@/context/CartContext"
import LoginForm from "./auth/login-form"
import RegisterForm from "./auth/register-form"
import UserAccount from "./auth/user-account"
import Image from "next/image"

interface LayoutProps {
  children: React.ReactNode
  setCurrentPage?: (page: string) => void
}

const Layout = ({ children }: LayoutProps) => {
  const router = useRouter()
  const [currentView, setCurrentView] = useState<string | null>(null)

  const handleNavigation = (page: string) => {
    console.log(`Navegando desde Layout a: ${page}`)

    // Manejar las vistas de autenticación
    if (page === "iniciar-sesion" || page === "registrarse" || page === "mi-cuenta") {
      setCurrentView(page)
      return
    }

    // Resetear la vista actual si navegamos a otra página
    setCurrentView(null)

    // Navegación normal
    if (page === "inicio") {
      router.push("/")
    } else if (page === "velas") {
      router.push("/usuario/velas")
    } else if (page === "decorativos") {
      router.push("/usuario/decorativos")
    } else if (page === "waxMelts") {
      router.push("/usuario/wax-melts")
    } else if (page === "accesorios") {
      router.push("/usuario/accesorios")
    } else if (page === "all") {
      router.push("/usuario/all")
    } else if (page === "esencias") {
      router.push("/usuario/esencias")
    } else if (page === "carrito") {
      router.push("/carrito")
    } else if (page === "envios-devoluciones") {
      router.push("/envios-devoluciones")
    } else {
      console.log(`Implementar navegación para: ${page}`)
    }
  }

  // Funciones para pasar a los formularios de autenticación
  const navigateToRegister = () => {
    setCurrentView("registrarse");
  };

  const navigateToLogin = () => {
    setCurrentView("iniciar-sesion");
  };

  // Renderizar el contenido según la vista actual
  const renderAuthContent = () => {
    switch (currentView) {
      case "iniciar-sesion":
        return (
          <LoginForm
            onSuccess={() => setCurrentView(null)}
            onNavigateToRegister={navigateToRegister} // Pasamos la función para ir a registrarse
          />
        );
      case "registrarse":
        return (
          <RegisterForm
            onSuccess={() => setCurrentView(null)}
            onNavigateToLogin={navigateToLogin} // Pasamos la función para ir a iniciar sesión
          />
        );
      case "mi-cuenta":
        return <UserAccount />;
      default:
        return children;
    }
  };

  const isAuthView =
    currentView === "iniciar-sesion" ||
    currentView === "registrarse" ||
    currentView === "mi-cuenta"

  return (
    <CartProvider>
      {isAuthView ? (
        <div className="min-h-screen bg-white text-slate-900 flex flex-col">
          <header className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <button
              type="button"
              onClick={() => {
                setCurrentView(null)
                router.push("/")
              }}
              className="flex items-center gap-3 text-left"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm">
                <Image
                  src="/icono.png"
                  alt="Logo Mininazen"
                  width={32}
                  height={32}
                  className="h-7 w-7 object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xs font-semibold tracking-[0.28em] uppercase text-slate-700">
                  Mininazen
                </span>
                <span className="text-[11px] text-slate-500">Velas aromáticas artesanales</span>
              </div>
            </button>
          </header>
          <main className="flex-1 flex justify-center">
            <div className="w-full max-w-3xl px-4">
              {renderAuthContent()}
            </div>
          </main>
        </div>
      ) : (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
          <Header setCurrentPage={handleNavigation} />
          <main className="flex-grow">{renderAuthContent()}</main>
          <Footer setCurrentPage={handleNavigation} />
        </div>
      )}
    </CartProvider>
  );
};

export default Layout;
