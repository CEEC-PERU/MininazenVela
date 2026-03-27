"use client"

import type React from "react"

interface HeroeProps {
  onExploreClick: () => void
  onShopNowClick?: () => void
}

const Heroe: React.FC<HeroeProps> = ({ onExploreClick, onShopNowClick }) => {
  const handlePrimary = () => {
    if (onShopNowClick) {
      onShopNowClick()
    } else {
      onExploreClick()
    }
  }

  return (
    <section className="relative">
      <div className="w-full h-[70vh] md:h-[80vh] bg-[url('/header.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/5" />
        <div className="container mx-auto h-full flex items-center justify-center md:justify-start px-6 md:px-10 relative z-10">
          <div className="max-w-2xl rounded-3xl bg-black/20 backdrop-blur-[2px] px-6 py-7 md:px-8 md:py-9 text-white shadow-[0_30px_80px_rgba(15,23,42,0.45)]">
            <p className="mb-2 text-xs md:text-sm tracking-[0.35em] uppercase text-slate-100/80">
              Colección especial · Armonía Minina
            </p>
            <h1 className="mb-4 text-[2.1rem] md:text-[2.6rem] lg:text-[3rem] leading-tight font-light">
              <span className="block text-[0.95rem] md:text-base tracking-[0.32em] uppercase text-slate-200/90 mb-1">
                Artesanal · Aromático · Hecho en Perú
              </span>
              <span className="block font-serif text-[2.2rem] md:text-[2.8rem] lg:text-[3.2rem] leading-tight">
                Velas que convierten tu hogar
                <span className="block text-slate-50 font-semibold">
                  en un ritual de calma.
                </span>
              </span>
            </h1>
            <p className="mb-8 text-sm md:text-base text-slate-100/85 max-w-xl">
              Fragancias suaves, cera de soja natural y detalles hechos a mano para crear
              momentos de pausa, luz y bienestar en cada rincón.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={handlePrimary}
                className="w-full sm:w-auto rounded-full bg-[#a6b7d1] px-8 py-3 text-sm md:text-base font-medium tracking-wide text-slate-900 shadow-md hover:bg-[#93a7c9] transition-colors"
              >
                Comprar ahora
              </button>
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto rounded-full border border-white/75 bg-transparent px-8 py-3 text-sm md:text-base font-medium tracking-wide text-white/90 hover:bg-white/10 transition-colors"
              >
                Explorar colección
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Heroe