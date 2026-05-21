"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Ticket, ArrowRight, Users, Baby, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PricingCTA() {
  return (
    <section id="precios" className="py-24 bg-gradient-to-b from-[#0099FF] to-[#003366] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-[#ffffff]" />
        <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-[#ffffff]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#ffffff]" />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block rounded-full bg-[#FFCC00] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#003366] mb-4"
          >
            Precios
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-[#ffffff] sm:text-4xl md:text-5xl text-balance"
          >
            Tarifas de Entrada
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-[#ffffff]/90 font-serif text-lg"
          >
            Acceso completo a todas las atracciones del parque
          </motion.p>
        </div>

        {/* Quick prices */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid gap-4 sm:grid-cols-3 max-w-3xl mx-auto mb-10"
        >
          <div className="flex items-center gap-4 rounded-2xl bg-[#ffffff]/10 backdrop-blur-sm p-5 border border-[#ffffff]/20">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFCC00]">
              <Ticket className="h-6 w-6 text-[#003366]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#ffffff]">$220</p>
              <p className="text-sm text-[#ffffff]/80">Entrada General</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-[#ffffff]/10 backdrop-blur-sm p-5 border border-[#ffffff]/20">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#009933]">
              <Users className="h-6 w-6 text-[#ffffff]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#ffffff]">$150</p>
              <p className="text-sm text-[#ffffff]/80">INAPAM</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-[#ffffff]/10 backdrop-blur-sm p-5 border border-[#ffffff]/20">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0099FF]">
              <Baby className="h-6 w-6 text-[#ffffff]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#ffffff]">Gratis</p>
              <p className="text-sm text-[#ffffff]/80">Niños -1m</p>
            </div>
          </div>
        </motion.div>

        {/* Horario */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-3 text-[#ffffff]/90 mb-10"
        >
          <Clock className="h-5 w-5" />
          <span className="font-serif">Horario: 6:00 am - 8:00 pm | Lunes a Domingo</span>
        </motion.div>

        {/* CTA Button */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <Button asChild size="lg" className="bg-[#FF6600] text-[#ffffff] hover:bg-[#E65C00] font-semibold text-base px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all">
            <Link href="/precios" className="inline-flex items-center gap-2">
              Comprar Boletos
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
