/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        // CONTINGENCIA: WebP en public/images/optimized/<tabla>/<id>.webp.
        // Inmutables: cada archivo se nombra por id, está verificado por sha256 y NUNCA se sobrescribe.
        // Para cambiar una imagen, usar un nombre nuevo (no reemplazar el archivo existente).
        source: "/images/optimized/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ]
  },
}

export default nextConfig
