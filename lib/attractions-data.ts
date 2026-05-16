import {
    Droplet,
    Waves,
    Clover,
    Baby,
    Zap,
    Eye,
    Trophy,
    LucideIcon, //
} from "lucide-react"

export interface Attraction{
    title:string,
    description:string,
    longDescription?:string
    images:string[]
    icon:LucideIcon,
    badge:string,
    badgeColor:string,
    temperatura:string,
    profundidad:string,
    horario:string,
    capacidad:string,
    slug:string
}


export const attractions : Attraction[] = [
    {
        title: "Playa sirena",
        description: "Una de las atracciones más divertidas de Hidalgo, ideal para disfrutar en familia y crear momentos inolvidables. Esta impresionante alberca de olas tiene capacidad para 1,200 personas y además cuenta con un área infantil, perfecta para los más pequeños.",
        images: [
            "/attractions/playa-sirena/PLAYA-SIRENA.png",
            "/attractions/playa-sirena/playa-sirena-2.jpg",
            "/attractions/playa-sirena/playa-sirena-3.jpg",
        ],
        icon: Waves,
        badge: "Popular",
        badgeColor: "bg-[#ED8B00] text-[#ffffff]",
        temperatura: "27°C",
        profundidad: ".30 m - 1.70 m de profundidad",
        horario: "12:00 pm a 4:00 pm",
        capacidad: "500 personas",
        slug:'playa-sirena'
    },



    {
        title: "Bahía pirata",
        description: "Embárcate en una emocionante aventura en la Isla Pirata, un espacio lleno de fantasía donde la diversión no tiene límites. Rodeada de un impresionante barco naufragado y un gigantesco pulpo que parece cobrar vida, esta área te invita a explorar, jugar y dejar volar tu imaginación.",
        images: [
            "/attractions/infantil-2/INFANTIL-2.png",
            "/attractions/infantil-2/infantil-3.jpg"
        ],
        icon: Zap,
        badge: "Infantil",
        badgeColor: "bg-[#ED8B00] text-[#ffffff]",
        temperatura: "26°C",
        profundidad: ".30 m",
        horario: "9:30 am a 5:00 pm",
        capacidad: "120 niños",
        slug:'bahia-pirata'
    },

    {
        title: "Isla aventura",
        description: " Si visitas con los más pequeños, esta será sin duda su lugar favorito. Un espacio diseñado especialmente para que los niños se diviertan de forma segura y sin parar. ",
        images: [
            "/attractions/infantil-1/INFANTIL-1.png",
            "/attractions/infantil-1/infantil-2.jpg"
        ],
        icon: Droplet,
        badge: "Infantil",
        badgeColor: "bg-[#00843D] text-[#ffffff]",
        temperatura: "26°C",
        profundidad: ".35 m",
        horario: "9:30 am a 5:00 pm",
        capacidad: "400 niños",
        slug:'isla-aventura'
    },

    {
        title: "Kraken",
        description: "El Kraken es un imponente tobogán gigante con múltiples tentáculos que pondrá a prueba tu valentía mientras te deslizas a toda velocidad entre curvas y giros llenos de emoción.",
        images: [
            "/attractions/kraken/KRAKEN.png",
            "/attractions/kraken/kraken2.jpg"
        ],
        icon: Clover,
        badge: "Popular",
        badgeColor: "bg-[#62B5E5] text-[#ffffff]",
        temperatura: "24°C",
        profundidad: "caida",
        horario: "10:30 am a 4:00 pm",
        capacidad: "4 personas por lanzamiento",
        slug:'kraken'
    },


    {
        title: "Toboganes",
        description: "Con una imponente torre de 18 metros de altura, nuestros toboganes están listos para llenarte de emoción desde el primer momento. Disfruta de un tobogán abierto de 50 metros, otro de 70 metros, y un increíble multicanal de 4 carriles con 90 metros de pura diversión.",
        images: [
            "/attractions/toboganes/toboganes-1.jpg",
            "/attractions/toboganes/toboganes-2.jpg",
        ],
        icon: Eye,
        badge: "Popular",
        badgeColor: "bg-[#00843D] text-[#ffffff]",
        temperatura: "28°C",
        profundidad: "18 m",
        horario: "10:30 am a 4:30 am",
        capacidad: "300 personas",
        slug:'toboganes'
    },



    {
        title: "Ojo de agua",
        description: "Sin duda, uno de los principales atractivos del parqu es su emblemático “Ojo de Agua”, del cual brota un impresionante caudal de 100 litros por segundo. En esta zona podrás encontrar tres pozas, ideales para disfrutar y relajarte en sus cálidas y reconfortantes aguas termales.",
        images: [
            "/attractions/ojo-de-agua/OJO-DE-AGUA.png",
            "/attractions/ojo-de-agua/ojo-de-agua-2.jpg",
            "/attractions/ojo-de-agua/ojo-de-agua-3.jpg",
        ],
        icon: Baby,
        badge: "Familiar",
        badgeColor: "bg-[#FFD100] text-[#6B3D2E]",
        temperatura: "36°C",
        profundidad: ".30 m - .60 m de profundidad",
        horario: "6:00 am a 4:30 pm",
        capacidad: "300 personas",
        slug:'ojo-de-agua'
    },


    {
        title: "Trébol",
        description: "Una alberca familiar ideal para disfrutar en compañía de chicos y grandes. Aquí podrás divertirte con su impresionante géiser artificial de 7 metros de altura, además de sus juegos acuáticos en forma de barco, mariposa y hongo, que hacen de este espacio una experiencia llena de alegría y entretenimiento.",
        images: [
            "/attractions/trebol/TREBOL.png",
            "/attractions/trebol/trebol-2.jpg",
        ],
        icon: Eye,
        badge: "Familiar",
        badgeColor: "bg-[#00843D] text-[#ffffff]",
        temperatura: "29°C",
        profundidad: ".60 m - 1.50 m de profundiad",
        horario: "6:00 am a 4:30 pm",
        capacidad: "300 personas",
        slug:'alberca-trebol'
    },

    {
        title: "Familiar",
        description: "Compite con tus amigos y familia en nuestras pistas paralelas. Quien llega primero al agua? Una experiencia llena de emocion y competencia sana para todas las edades.",
        images: [
            "/attractions/olimpica/OLIMPICA.png",
            "/attractions/olimpica/olimpica-2.jpg"
        ],
        icon: Trophy,
        badge: "Diversion",
        badgeColor: "bg-[#62B5E5] text-[#ffffff]",
        temperatura: "28°C",
        profundidad: "1.60 m de produndidad",
        horario: "6:00 am a 6:00 pm",
        capacidad: "600 personas",
        slug:'alberca-familiar'
    },
]

export function getAttractionBySlug(slug: string): Attraction | undefined {
  return attractions.find((attraction) => attraction.slug === slug)
}

export function getAllAttractionSlugs(): string[] {
  return attractions.map((attraction) => attraction.slug)
}
