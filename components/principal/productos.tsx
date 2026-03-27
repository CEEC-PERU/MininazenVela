"use client"

import React from "react"
import Link from "next/link"

const productosData = [
  {
    id: 1,
    nombre: "Vela Ritual de Calma",
    descripcion: "Notas suaves de lavanda y vainilla para noches tranquilas.",
    precio: "S/ 79",
    imagen: "/decorativo2.jpg",
  },
  {
    id: 2,
    nombre: "Bruma de Atardecer",
    descripcion: "Cítricos ligeros y flores blancas que iluminan tu día.",
    precio: "S/ 68",
    imagen: "/decorativo3.jpg",
  },
  {
    id: 3,
    nombre: "Llama Esencial",
    descripcion: "Cera de soja 100% natural con aceites esenciales.",
    precio: "S/ 59",
    imagen: "/decorativo4.jpg",
  },
  {
    id: 4,
    nombre: "Set Mininazen",
    descripcion: "La combinación perfecta para regalar calma y luz.",
    precio: "S/ 149",
    imagen: "/vela5.jpg",
  },
]

const ProductosDestacados = React.forwardRef<HTMLDivElement>((_, ref) => (
  <section
    ref={ref}
    id="productos-destacados"
    className="bg-slate-50/80 py-16 sm:py-20 border-t border-slate-100"
  >
    <div className="container mx-auto px-4">
      <div className="mb-10 text-center">
        <p className="mb-2 text-xs font-medium tracking-[0.35em] uppercase text-slate-500">
          Colección destacada
        </p>
        <h2 className="text-3xl md:text-4xl font-light text-[#a3b4d1] mb-3">
          Velas pensadas para tus rituales diarios
        </h2>
        <p className="mx-auto max-w-2xl text-sm md:text-base text-slate-600">
          Seleccionamos algunas piezas para que descubras la esencia de Mininazen:
          luz suave, fragancias envolventes y detalles artesanales que elevan cada momento.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {productosData.map((producto) => (
          <article
            key={producto.id}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white/90 shadow-sm ring-1 ring-slate-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
              <h3 className="mb-1 text-base font-medium tracking-wide text-slate-900">
                {producto.nombre}
              </h3>
              <p className="mb-3 line-clamp-2 text-sm text-slate-600">
                {producto.descripcion}
              </p>
              <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-sm font-semibold text-slate-900">{producto.precio}</span>
                <Link
                  href="/usuario/all"
                  className="text-xs font-medium tracking-wide text-[#b08b57] hover:text-[#9a7645] transition-colors"
                >
                  Ver colección
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/usuario/all" className="verTodosProductos__boton">
          Ver todos los productos
        </Link>
      </div>
    </div>
  </section>
))

ProductosDestacados.displayName = "ProductosDestacados"

export default ProductosDestacados