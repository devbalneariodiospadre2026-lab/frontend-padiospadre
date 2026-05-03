"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Home, Waves, Tent, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#62B5E5]/10 via-[#f5f7f9] to-[#00843D]/10 flex flex-col items-center justify-center px-6 py-12">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <Link href="/">
          <Image
            src="/icons/logo.png"
            alt="Balneario Dios Padre"
            width={180}
            height={80}
            className="object-contain"
          />
        </Link>
      </motion.div>

      {/* Ilustracion animada */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative mb-8"
      >
        <div className="text-[150px] sm:text-[200px] font-extrabold text-[#62B5E5]/20 leading-none select-none">
          404
        </div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <Waves className="h-20 w-20 sm:h-28 sm:w-28 text-[#62B5E5]" />
        </motion.div>
      </motion.div>

      {/* Mensaje */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="text-center mb-10"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-[#6B3D2E] mb-3">
          Pagina no encontrada
        </h1>
        <p className="text-[#6B3D2E]/70 font-serif max-w-md mx-auto">
          Parece que te perdiste en las olas. La página que buscas no existe o fue movida a otro lugar.
        </p>
      </motion.div>

      {/* Botones de navegacion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 w-full max-w-md"
      >
        <Button asChild className="flex-1 bg-[#62B5E5] text-white hover:bg-[#4DA3D3]">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Ir al Inicio
          </Link>
        </Button>
        <Button asChild variant="outline" className="flex-1 border-[#00843D] text-[#00843D] hover:bg-[#00843D]/10">
          <Link href="/acampar">
            <Tent className="mr-2 h-4 w-4" />
            Zona de Acampar
          </Link>
        </Button>
      </motion.div>

      {/* Enlace de contacto */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-10 text-center"
      >
        <p className="text-sm text-[#6B3D2E]/60 font-serif mb-2">
          ¿Necesitas ayuda?
        </p>
        <Link
          href="https://wa.me/527721067997"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#00843D] hover:text-[#006B31] font-medium transition-colors"
        >
          <Phone className="h-4 w-4" />
          Contáctanos por WhatsApp
        </Link>
      </motion.div>

      {/* Decoracion inferior */}
      <div className="fixed bottom-0 left-0 right-0 h-1 flex">
        <div className="flex-1 bg-[#62B5E5]" />
        <div className="flex-1 bg-[#00843D]" />
        <div className="flex-1 bg-[#ED8B00]" />
        <div className="flex-1 bg-[#FFD100]" />
        <div className="flex-1 bg-[#6B3D2E]" />
      </div>
    </div>
  )
}
