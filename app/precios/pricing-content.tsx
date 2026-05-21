"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Baby, 
  Clock, 
  ShoppingBag, 
  RotateCcw, 
  CreditCard, 
  AlertCircle, 
  MessageCircle, 
  Ticket,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export function PricingContent() {
  const [copied, setCopied] = useState(false)
  const clabe = "002298700434124086"

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(clabe)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Error al copiar:", err)
    }
  }

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Horario del balneario */}
        <motion.div 
          {...fadeInUp}
          className="mx-auto max-w-3xl mb-12"
        >
          <div className="flex flex-col gap-4 rounded-2xl border-2 border-[#62B5E5] bg-[#ffffff] p-6 sm:p-8 shadow-lg sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#62B5E5]">
                <Clock className="h-7 w-7 text-[#ffffff]" />
              </div>
              <div>
                <p className="text-lg font-bold text-[#6B3D2E]">Horario del Parque</p>
                <p className="text-sm text-[#6B3D2E]/70 font-serif">Abierto todos los dias</p>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-3xl font-bold text-[#62B5E5]">6:00 am - 8:00 pm</p>
              <p className="text-xs text-[#6B3D2E]/60 font-serif">Lunes a Domingo</p>
            </div>
          </div>
        </motion.div>

        {/* Tarjetas de precio */}
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto mb-16"
        >
          {/* Entrada General */}
          <motion.div 
            variants={fadeInUp}
            className="relative flex flex-col items-center rounded-2xl border border-[#62B5E5] bg-[#ffffff] p-8 shadow-lg hover:shadow-xl transition-shadow h-full min-h-[320px]"
          >
            <span className="absolute -top-3 rounded-full bg-[#FFD100] px-5 py-1.5 text-sm font-semibold text-[#6B3D2E]">
              Acceso público
            </span>
            <h3 className="text-xl font-bold text-[#6B3D2E] mb-2 mt-3">Entrada General</h3>
            <p className="text-sm text-[#6B3D2E]/70 font-serif mb-6 text-center h-10">
              Disfruta de todas las atracciones del parque
            </p>
            <div className="flex-1 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold text-[#6B3D2E]">$220</span>
              <span className="text-sm text-[#6B3D2E]/70 font-serif mt-1">por persona</span>
            </div>
            <div className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#6B3D2E]/10 py-3 px-4 mt-auto">
              <Ticket className="h-5 w-5 text-[#6B3D2E]" />
              <span className="text-sm font-medium text-[#6B3D2E]">Boletos solo en taquilla</span>
            </div>
          </motion.div>

          {/* Adultos Mayores INAPAM */}
          <motion.div 
            variants={fadeInUp}
            className="relative flex flex-col items-center rounded-2xl border border-[#d1d7dc] bg-[#ffffff] p-8 shadow-lg hover:shadow-xl transition-shadow h-full min-h-[320px]"
          >
            <span className="absolute -top-3 rounded-full bg-[#00843D] px-5 py-1.5 text-sm font-semibold text-[#ffffff]">
              INAPAM
            </span>
            <h3 className="text-xl font-bold text-[#6B3D2E] mb-2 mt-3">Adultos Mayores</h3>
            <p className="text-sm text-[#6B3D2E]/70 font-serif mb-6 text-center h-10">
              Con credencial vigente del INAPAM
            </p>
            <div className="flex-1 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold text-[#6B3D2E]">$150</span>
              <span className="text-sm text-[#6B3D2E]/70 font-serif mt-1">por persona</span>
            </div>
            <div className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#6B3D2E]/10 py-3 px-4 mt-auto">
              <Ticket className="h-5 w-5 text-[#6B3D2E]" />
              <span className="text-sm font-medium text-[#6B3D2E]">Boletos solo en taquilla</span>
            </div>
          </motion.div>

          {/* Ninos menores de 1 metro */}
          <motion.div 
            variants={fadeInUp}
            className="relative flex flex-col items-center rounded-2xl border border-[#62B5E5] bg-[#ffffff] p-8 shadow-lg hover:shadow-xl transition-shadow h-full min-h-[320px]"
          >
            <span className="absolute -top-3 rounded-full bg-[#62B5E5] px-5 py-1.5 text-sm font-semibold text-[#ffffff]">
              Infantil
            </span>
            <h3 className="text-xl font-bold text-[#6B3D2E] mb-2 mt-3">Niños menores de 1 Metro</h3>
            <p className="text-sm text-[#6B3D2E]/70 font-serif mb-6 text-center h-10">
              Menores de 1 metro de estatura
            </p>
            <div className="flex-1 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold text-[#00843D]">Gratis</span>
              <span className="text-sm text-[#6B3D2E]/70 font-serif mt-1">sin costo</span>
            </div>
            <div className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#00843D]/10 py-3 px-4 mt-auto">
              <Baby className="h-5 w-5 text-[#00843D]" />
              <span className="text-sm font-medium text-[#00843D]">Entrada libre</span>
            </div>
          </motion.div>

          {/* Grupos de 20+ Personas */}
          <motion.div 
            variants={fadeInUp}
            className="relative flex flex-col items-center rounded-2xl border-2 border-[#ED8B00] bg-[#ffffff] p-8 shadow-lg hover:shadow-xl transition-shadow h-full min-h-[320px]"
          >
            <span className="absolute -top-3 rounded-full bg-[#ED8B00] px-5 py-1.5 text-sm font-semibold text-[#ffffff]">
              Grupos
            </span>
            <h3 className="text-xl font-bold text-[#6B3D2E] mb-2 mt-3">20+ Personas</h3>
            <p className="text-sm text-[#6B3D2E]/70 font-serif mb-6 text-center h-10">
              Excursiones, escuelas y empresas
            </p>
            <div className="flex-1 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-[#ED8B00]">Precio especial</span>
              <span className="text-sm text-[#6B3D2E]/70 font-serif mt-1">cotización</span>
            </div>
            <Button asChild className="w-full bg-[#00843D] text-[#ffffff] hover:bg-[#006B31] mt-auto text-sm py-3">
              <Link
                href="https://wa.me/527721067996?text=Hola,%20me%20interesa%20informacion%20sobre%20descuentos%20para%20grupos%20de%2020%20o%20mas%20personas"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Informacion adicional */}
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Notas de acceso */}
          <motion.div 
            {...fadeInUp}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="rounded-2xl border border-[#FFD100] bg-[#FFD100]/10 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD100]">
                  <ShoppingBag className="h-5 w-5 text-[#6B3D2E]" />
                </div>
                <p className="font-bold text-[#6B3D2E]">Acceso de alimentos</p>
              </div>
              <p className="text-sm text-[#6B3D2E]/70 font-serif leading-relaxed">
                Se permite el ingreso de alimentos, bebidas y abarrotes únicamente en el primer acceso al Parque
              </p>
              <p className="text-sm text-[#6B3D2E]/70 font-serif leading-relaxed">
                No se permite el ingreso de envases de cristal.
              </p>
            </div>
            <div className="rounded-2xl border border-[#FFD100] bg-[#FFD100]/10 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD100]">
                  <RotateCcw className="h-5 w-5 text-[#6B3D2E]" />
                </div>
                <p className="font-bold text-[#6B3D2E]">Salida y reingreso</p>
              </div>
              <p className="text-sm text-[#6B3D2E]/70 font-serif leading-relaxed">
                Pueden salir de las instalaciones portando su brazalete, unicamente por cosas de uso personal.
              </p>
            </div>
          </motion.div>

          {/* Metodos de pago */}
          <motion.div 
            {...fadeInUp}
            className="rounded-2xl border border-[#00843D] bg-[#00843D]/5 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00843D]">
                <CreditCard className="h-6 w-6 text-[#ffffff]" />
              </div>
              <h3 className="text-xl font-bold text-[#6B3D2E]">Metodos de pago</h3>
            </div>
            <div className="space-y-3">
              <p className="text-[#6B3D2E]/80 font-serif">
                Aceptamos pagos con tarjeta en taquilla y establecimientos dentro del parque.
              </p>
              <p className="text-[#6B3D2E]/80 font-serif">
                Para realizar reservaciones de su grupo o excursión, los organizadores podrán realizar depósito o transferencia.
              </p>
            </div>
          </motion.div>

          {/* Nota importante */}
          <motion.div 
            {...fadeInUp}
            className="flex items-start gap-4 rounded-2xl border-2 border-[#ED8B00] bg-[#ED8B00]/10 p-6"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ED8B00]">
              <AlertCircle className="h-5 w-5 text-[#ffffff]" />
            </div>
            <div>
              <p className="font-bold text-[#6B3D2E] mb-1">Importante</p>
              <p className="text-sm text-[#6B3D2E]/80 font-serif">
                Antes de realizar su pago, contactar con el equipo de atención telefónica en cualquiera de los números antes mencionados para confirmar disponibilidad y precios vigentes.
              </p>
            </div>
          </motion.div>


        </div>
      </div>
    </section>
  )
}
