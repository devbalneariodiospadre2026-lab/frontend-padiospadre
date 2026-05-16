import { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { 
  ArrowLeft, 
  Thermometer, 
  Ruler, 
  Clock, 
  Users, 
  Check,
  AlertTriangle,
  ChevronRight
} from "lucide-react"
import { getAttractionBySlug, getAllAttractionSlugs, attractions } from "@/lib/attractions-data"
import { Button } from "@/components/ui/button"
import { AttractionGallery } from "./gallery"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllAttractionSlugs().map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const attraction = getAttractionBySlug(slug)

  if (!attraction) {
    return {
      title: "Atraccion no encontrada - Balneario Dios Padre",
    }
  }

  return {
    title: `${attraction.title} - Atracciones | Balneario Dios Padre`,
    description: attraction.description,
    openGraph: {
      title: `${attraction.title} - Balneario Dios Padre`,
      description: attraction.description,
      images: [attraction.images[0]],
    },
  }
}

export default async function AttractionPage({ params }: Props) {
  const { slug } = await params
  const attraction = getAttractionBySlug(slug)

  if (!attraction) {
    notFound()
  }

  const Icon = attraction.icon

  // Obtener atracciones relacionadas (excluyendo la actual)
  const relatedAttractions = attractions
    .filter((a) => a.slug !== slug)
    .slice(0, 3)

  return (
    <main className="min-h-screen bg-[#f5f7f9]">
      {/* Header con imagen de fondo */}
      <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh]">
        <Image
          src={attraction.images[0]}
          alt={attraction.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#6B3D2E] via-[#6B3D2E]/50 to-transparent" />
        
        {/* Navegacion */}
        <div className="absolute top-0 left-0 right-0 p-4 sm:p-6">
          <div className="mx-auto max-w-7xl">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#ffffff]/90 px-4 py-2 text-sm font-medium text-[#6B3D2E] shadow-lg hover:bg-[#ffffff] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al inicio
            </Link>
          </div>
        </div>

        {/* Info sobre la imagen */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="mx-auto max-w-7xl">
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold mb-3 ${attraction.badgeColor}`}>
              {attraction.badge}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#ffffff] mb-2">
              {attraction.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Columna principal */}
          <div className="lg:col-span-2 space-y-8">
            {/* Descripcion completa */}
            <section className="rounded-2xl bg-[#ffffff] p-6 sm:p-8 shadow-sm border border-[#d1d7dc]">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#62B5E5]/10">
                  <Icon className="h-6 w-6 text-[#62B5E5]" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#6B3D2E]">
                  Acerca de {attraction.title}
                </h2>
              </div>
              <p className="text-[#6B3D2E]/80 font-serif leading-relaxed text-sm sm:text-base">
                {attraction.description}
              </p>
            </section>

            {/* Galeria de imagenes */}
            <section className="rounded-2xl bg-[#ffffff] p-6 sm:p-8 shadow-sm border border-[#d1d7dc]">
              <h2 className="text-xl sm:text-2xl font-bold text-[#6B3D2E] mb-6">
                Galeria de Fotos
              </h2>
              <AttractionGallery images={attraction.images} title={attraction.title} />
            </section>

            {/* Caracteristicas */}

            {/* Recomendaciones */}
          </div>

          {/* Columna lateral - Info rapida */}
          <div className="space-y-6">
            {/* Tarjeta de informacion */}
            <div className="rounded-2xl bg-[#ffffff] p-6 shadow-sm border border-[#d1d7dc] sticky top-24">
              <h3 className="text-lg font-bold text-[#6B3D2E] mb-6">
                Informacion Rapida
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 rounded-xl bg-[#ED8B00]/10 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ED8B00]/20">
                    <Thermometer className="h-5 w-5 text-[#ED8B00]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6B3D2E]/60 uppercase tracking-wide">Temperatura</p>
                    <p className="text-sm font-semibold text-[#6B3D2E]">{attraction.temperatura}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-[#62B5E5]/10 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#62B5E5]/20">
                    <Ruler className="h-5 w-5 text-[#62B5E5]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6B3D2E]/60 uppercase tracking-wide">Profundidad</p>
                    <p className="text-sm font-semibold text-[#6B3D2E]">{attraction.profundidad}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-[#00843D]/10 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00843D]/20">
                    <Clock className="h-5 w-5 text-[#00843D]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6B3D2E]/60 uppercase tracking-wide">Horario</p>
                    <p className="text-sm font-semibold text-[#6B3D2E]">{attraction.horario}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-[#FFD100]/20 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFD100]/30">
                    <Users className="h-5 w-5 text-[#6B3D2E]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#6B3D2E]/60 uppercase tracking-wide">Capacidad</p>
                    <p className="text-sm font-semibold text-[#6B3D2E]">{attraction.capacidad}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#d1d7dc]">
                <Button asChild className="w-full bg-[#62B5E5] hover:bg-[#4DA3D3] text-[#ffffff]">
                  <Link href="/#precios">
                    Ver precios de entrada
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Otras atracciones */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#6B3D2E] mb-8">
            Otras Atracciones
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedAttractions.map((related) => {
              const RelatedIcon = related.icon
              return (
                <Link
                  key={related.slug}
                  href={`/atracciones/${related.slug}`}
                  className="group relative overflow-hidden rounded-xl bg-[#ffffff] border border-[#d1d7dc] shadow-sm hover:border-[#62B5E5] hover:shadow-md transition-all"
                >
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <Image
                      src={related.images[0]}
                      alt={related.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[#6B3D2E]/20 transition-opacity group-hover:opacity-0" />
                    <div className="absolute top-3 left-3">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${related.badgeColor}`}>
                        {related.badge}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#62B5E5]/10">
                        <RelatedIcon className="h-4 w-4 text-[#62B5E5]" />
                      </div>
                      <h3 className="text-base font-bold text-[#6B3D2E]">
                        {related.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#6B3D2E]/70 font-serif line-clamp-2">
                      {related.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}
