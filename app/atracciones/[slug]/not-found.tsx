import Link from "next/link"
import Image from "next/image"
import { Home, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AttractionNotFound() {
  return (
    <main className="min-h-screen bg-[#f5f7f9] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* Logo */}
        <Link href="/" className="inline-block mb-8">
          <div className="relative h-20 w-44 mx-auto">
            <Image
              src="/images/logo.png"
              alt="Balneario Dios Padre"
              fill
              className="object-contain"
            />
          </div>
        </Link>

        {/* 404 */}
        <div className="relative mb-8">
          <span className="text-[120px] sm:text-[150px] font-extrabold text-[#62B5E5]/20 leading-none">
            404
          </span>
        </div>

        {/* Mensaje */}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#6B3D2E] mb-4">
          Atraccion no encontrada
        </h1>
        <p className="text-[#6B3D2E]/70 font-serif mb-8">
          Lo sentimos, la atraccion que buscas no existe o ha sido movida. 
          Explora nuestras otras increibles atracciones.
        </p>

        {/* Botones */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-[#62B5E5] hover:bg-[#4DA3D3] text-[#ffffff]">
            <Link href="/#atracciones">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Ver todas las atracciones
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-[#6B3D2E]/30 text-[#6B3D2E] hover:bg-[#6B3D2E]/10">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Ir al inicio
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}