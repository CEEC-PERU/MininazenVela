'use client'

import React, { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Heroe,
  CategoriasDestacadas,
  ProductosDestacados as ProductosDestacadosComponent,
  Newsletter,
} from '@/components/principal'
import Instagram from '@/components/principal/instagram'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const Principal = () => {
  const router = useRouter()
  const productosSectionRef = useRef<HTMLDivElement>(null)
  const [isDiscountOpen, setIsDiscountOpen] = useState(true)

  const scrollToProductos = () => {
    productosSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleShopNow = () => {
    router.push('/usuario/all')
  }

  const handleGetDiscount = () => {
    document.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'registrarse' } }))
    setIsDiscountOpen(false)
  }

  return (
    <>
      <Dialog open={isDiscountOpen} onOpenChange={setIsDiscountOpen}>
        <DialogContent className="max-w-md rounded-3xl border-0 bg-white/95 px-7 py-8 shadow-2xl">
          <DialogHeader className="space-y-3 text-center">
            <p className="text-xs font-medium tracking-[0.35em] uppercase text-[#a6b7d1]">
              Bienvenida a Mininazen
            </p>
            <DialogTitle className="text-2xl font-light text-slate-900">
              Obtén <span className="text-[#b08b57]">10% OFF</span> en tu primera compra
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-600">
              Regístrate y recibe un detalle especial para comenzar tu ritual de calma con nuestras velas artesanales.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-4">
            <div className="space-y-2 text-left">
              <label className="block text-xs font-medium tracking-wide text-slate-600">
                Correo electrónico <span className="text-slate-400 font-normal">(opcional)</span>
              </label>
              <Input
                type="email"
                placeholder="nombre@correo.com"
                className="h-10 rounded-full bg-slate-50/80 px-4 text-sm"
              />
              <p className="text-[11px] text-slate-400">
                Solo lo usaremos para enviarte tu código de bienvenida y novedades, sin spam.
              </p>
            </div>
            <Button
              type="button"
              onClick={handleGetDiscount}
              className="w-full h-10 rounded-full bg-[#a6b7d1] text-slate-900 hover:bg-[#93a7c9] text-sm font-medium tracking-wide"
            >
              Obtener mi descuento
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {!isDiscountOpen && (
        <button
          type="button"
          onClick={() => setIsDiscountOpen(true)}
          className="fixed right-4 top-1/2 z-40 -translate-y-1/2 rounded-full bg-[#a6b7d1] px-3 py-2 text-xs font-semibold tracking-[0.18em] text-slate-900 shadow-md hover:bg-[#93a7c9]"
        >
          10% OFF
        </button>
      )}

      <Heroe onExploreClick={scrollToProductos} onShopNowClick={handleShopNow} />

      <section className="bg-white py-14 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-2 text-xs font-medium tracking-[0.35em] uppercase text-slate-500">
              Por qué elegir Mininazen
            </p>
            <h2 className="mb-4 text-2xl md:text-3xl font-light text-slate-900">
              Velas que cuidan de ti y de tu espacio
            </h2>
            <p className="text-sm md:text-base text-slate-600">
              Cada pieza está pensada para acompañar tus pausas: materiales nobles, aromas equilibrados
              y un diseño que se integra con la calma de tu hogar.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-4">
            <div className="rounded-2xl bg-slate-50/80 p-5 text-left">
              <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-900">
                Hechas a mano
              </h3>
              <p className="text-sm text-slate-600">
                Cada vela es vertida y terminada a mano en pequeños lotes, con atención al detalle.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/80 p-5 text-left">
              <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-900">
                Cera de soja natural
              </h3>
              <p className="text-sm text-slate-600">
                Fórmulas limpias, veganas y de combustión lenta para una luz más suave y duradera.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/80 p-5 text-left">
              <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-900">
                Aromas exclusivos
              </h3>
              <p className="text-sm text-slate-600">
                Mezclas creadas para evocar calma, calidez y momentos íntimos de desconexión.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/80 p-5 text-left">
              <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-900">
                Entrega cuidada
              </h3>
              <p className="text-sm text-slate-600">
                Empaques pensados para proteger cada detalle y llegar listos para regalar o disfrutar.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CategoriasDestacadas />

      <Instagram
        instagramLink="https://www.instagram.com/mininazen.pe/"
        instagramIconSrc="/icono.png"
      />

      <div ref={productosSectionRef}>
        <ProductosDestacadosComponent />
      </div>

      <section className="bg-white py-16">
        <div className="container mx-auto px-4 grid gap-10 md:grid-cols-[1.2fr_minmax(0,1fr)] items-center">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-medium tracking-[0.35em] uppercase text-slate-500">
              Nuestra esencia
            </p>
            <h2 className="mb-4 text-2xl md:text-3xl font-light text-slate-900">
              Mininazen nace del deseo de hacer de lo cotidiano un ritual.
            </h2>
            <p className="mb-3 text-sm md:text-base text-slate-600">
              Creemos que la calma también se diseña: en la luz que enciendes al llegar a casa,
              en el aroma que te acompaña mientras lees o trabajas, en los pequeños detalles que
              convierten un espacio en refugio.
            </p>
            <p className="text-sm md:text-base text-slate-600">
              Cada vela es una invitación a pausar, respirar profundo y reconectar contigo misma.
            </p>
          </div>
          <div className="space-y-4 rounded-3xl bg-slate-50/80 p-6 text-sm text-slate-700">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500 mb-1">
                Voces de la comunidad
              </p>
              <p className="text-sm italic text-slate-700">
                “Desde que encendí mi primera vela de Mininazen, mi rutina de noche se siente más ligera y consciente.”
              </p>
              <p className="mt-2 text-xs font-medium text-slate-500">— Carolina, Lima</p>
            </div>
            <div className="border-t border-slate-200 pt-4">
              <p className="text-sm italic text-slate-700">
                “Me encanta regalarlas: el empaque, el aroma y la historia detrás hacen que se sientan realmente especiales.”
              </p>
              <p className="mt-2 text-xs font-medium text-slate-500">— Andrea, Cusco</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50/80 py-14">
        <div className="container mx-auto px-4 flex flex-col items-center text-center gap-4">
          <p className="text-xs font-medium tracking-[0.35em] uppercase text-slate-500">
            Último recordatorio suave
          </p>
          <h2 className="text-2xl md:text-3xl font-light text-slate-900">
            Comienza hoy tu ritual de calma con un 10% OFF.
          </h2>
          <p className="max-w-xl text-sm md:text-base text-slate-600">
            Elige tu fragancia favorita y deja que la luz de Mininazen te acompañe en los momentos que más importan.
          </p>
          <div className="mt-2 flex flex-col sm:flex-row gap-3">
            <Button
              type="button"
              onClick={handleShopNow}
              className="h-10 rounded-full bg-[#a6b7d1] text-slate-900 hover:bg-[#93a7c9] px-8 text-sm font-medium tracking-wide"
            >
              Ir a la tienda
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDiscountOpen(true)}
              className="h-10 rounded-full border-slate-300 px-8 text-sm font-medium tracking-wide"
            >
              Obtener mi 10% OFF
            </Button>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}

export default Principal