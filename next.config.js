/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    // Sirve las imágenes de /public directamente. El optimizador de imágenes
    // (/_next/image → /_ipx) devolvía error 500 en Netlify y las capturas no cargaban.
    unoptimized: true,
  },
}

module.exports = nextConfig
