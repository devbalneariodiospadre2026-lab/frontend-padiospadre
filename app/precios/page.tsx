import { Metadata } from "next"
import { NavbarMenu } from "@/components/navbar-menu";
import { Footer } from "@/components/footer"
import { PricingContent } from "./pricing-content"

export const metadata: Metadata = {
    title: "Precios y Tarifas - Parque Acuático Dios Padre | Parque Acuático Ixmiquilpan",
    description:
        "Consulta los precios de entrada al Balneario Dios Padre. Entrada general $220, adultos mayores INAPAM $150, ninos menores de 1 metro gratis. Descuentos especiales para grupos.",
    keywords: [
        "precios parque acuático dios padre",
        "tarifas parque acuatico ixmiquilpan",
        "entrada parque acuático hidalgo",
        "descuento grupos parque acuático",
        "INAPAM balneario",
    ],
    openGraph: {
        title: "Precios y Tarifas - Parque Acuático Dios Padre",
        description:
            "Entrada general $220, adultos mayores INAPAM $150, niños menores de 1 metro gratis. Descuentos especiales para grupos de mas de 20 personas.",
        type: "website",
    },
}

export default function PreciosPage() {
    return (
        <main className="min-h-screen bg-[#f5f7f9]">
            <NavbarMenu />

            {/* Hero Section */}
            {/* Aumentamos pb-24 para que la ola no alcance al texto en móviles */}
            <section className="relative pt-24 pb-24 md:pt-32 md:pb-32 bg-gradient-to-b from-[#62B5E5] to-[#4DA3D3] overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/pattern-waves.svg')] opacity-10" />

                <div className="relative mx-auto max-w-7xl px-6 text-center z-10">
                    <span className="inline-block rounded-full bg-[#ffffff]/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#ffffff] mb-4">
                        Tarifas 2024
                    </span>

                    {/* Ajuste de leading-tight para que el título no ocupe espacio innecesario */}
                    <h1 className="text-3xl font-bold tracking-tight text-[#ffffff] sm:text-5xl md:text-6xl leading-tight">
                        Precios y Entradas
                    </h1>

                    {/* Añadimos un margen inferior extra para alejarlo de la ola decorativa */}
                    <p className="mx-auto mt-4 mb-8 max-w-2xl text-[#ffffff]/90 font-serif text-base md:text-lg leading-relaxed">
                        Acceso completo a todas las atracciones del Parque Acuático Dios Padre
                    </p>
                </div>

                {/* Wave decoration - Ajustada para no subir demasiado */}
                <div className="absolute bottom-0 left-0 right-0 w-full leading-[0]">
                    <svg
                        viewBox="0 0 1440 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="relative block w-full h-[60px] md:h-auto"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
                            fill="#f5f7f9"
                        />
                    </svg>
                </div>
            </section>

            <PricingContent />

            <Footer />
        </main>
    )
}
