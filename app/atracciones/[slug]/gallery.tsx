"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react"

interface GalleryProps {
  images: string[]
  title: string
}

export function AttractionGallery({ images, title }: GalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1)
    }
  }

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1)
    }
  }

  return (
    <>
      {/* Grid de imagenes */}
      <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => openLightbox(index)}
            className="group relative aspect-video overflow-hidden rounded-xl border border-[#d1d7dc] hover:border-[#62B5E5] transition-colors"
          >
            <Image
              src={image}
              alt={`${title} - Imagen ${index + 1}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-[#6B3D2E]/0 group-hover:bg-[#6B3D2E]/20 transition-colors flex items-center justify-center">
              <ZoomIn className="h-8 w-8 text-[#ffffff] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-[#000000]/90 z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              {/* Boton cerrar */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#ffffff]/10 hover:bg-[#ffffff]/20 transition-colors"
                aria-label="Cerrar"
              >
                <X className="h-6 w-6 text-[#ffffff]" />
              </button>

              {/* Navegacion */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={goToPrevious}
                    className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#ffffff]/10 hover:bg-[#ffffff]/20 transition-colors"
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft className="h-8 w-8 text-[#ffffff]" />
                  </button>
                  <button
                    onClick={goToNext}
                    className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#ffffff]/10 hover:bg-[#ffffff]/20 transition-colors"
                    aria-label="Imagen siguiente"
                  >
                    <ChevronRight className="h-8 w-8 text-[#ffffff]" />
                  </button>
                </>
              )}

              {/* Imagen */}
              <div className="relative w-full max-w-5xl aspect-video">
                <Image
                  src={images[selectedIndex]}
                  alt={`${title} - Imagen ${selectedIndex + 1}`}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Indicadores */}
              {images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedIndex(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === selectedIndex 
                          ? "bg-[#ffffff] w-8" 
                          : "bg-[#ffffff]/50 w-2 hover:bg-[#ffffff]/70"
                      }`}
                      aria-label={`Ver imagen ${index + 1}`}
                    />
                  ))}
                </div>
              )}

              {/* Contador */}
              <div className="absolute top-4 left-4 rounded-full bg-[#ffffff]/10 px-3 py-1 text-sm text-[#ffffff]">
                {selectedIndex + 1} / {images.length}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
