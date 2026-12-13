/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produit un serveur autonome minimal (.next/standalone) pour l'image Docker.
  output: "standalone",
  poweredByHeader: false,
};

export default nextConfig;
