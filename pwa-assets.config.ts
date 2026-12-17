import { defineConfig } from '@vite-pwa/assets-generator/config'

// Run `npm run icons` after changing public/favicon.svg.
const resizeOptions = { fit: 'contain', background: '#12110f' } as const

export default defineConfig({
  images: ['public/favicon.svg'],
  preset: {
    transparent: { sizes: [192, 512], padding: 0.2, resizeOptions },
    // Android crops maskable icons to a circle, so the logo stays inside the middle 80%
    maskable: { sizes: [512], padding: 0.36, resizeOptions },
    apple: { sizes: [180], padding: 0.24, resizeOptions },
    assetName: (type, size) => {
      if (type === 'apple') return 'apple-touch-icon.png'
      return `${type === 'maskable' ? 'maskable' : 'pwa'}-${size.width}.png`
    },
  },
})
