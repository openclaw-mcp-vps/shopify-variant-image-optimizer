import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify Variant Image Optimizer — Auto-optimize product variant images for conversion',
  description: 'Analyze Shopify product images, A/B test image sequences, and track conversion impact automatically. Boost sales with AI-powered variant image optimization.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4d6ae1a3-2df0-4671-9afa-b3b9520d1694"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
