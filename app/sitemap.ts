import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap{
    return[
        {
            url:'https://padiospadre.com.mx',
            lastModified: new Date(),
            changeFrequency:'weekly',
            priority:1.0,
            images:[
                'https://padiospadre.com.mx/images/hero-descktop.jpg',
                'https://padiospadre.com.mx/attractions/infantil-1/infantil-2.jpg',
                'https://padiospadre.com.mx/attractions/kraken/KRAKEN.png',
                'https://padiospadre.com.mx/attractions/toboganes/toboganes-1.jpg',
            ]
        },
        {
            url:'https://padiospadre.com.mx/acampar',
            lastModified:new Date(),
            changeFrequency:'weekly',
            priority:0.8,
        }

    ];
}