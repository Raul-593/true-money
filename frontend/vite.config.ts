import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const raizFrontend = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  root: raizFrontend,
  build: {
    outDir: resolve(raizFrontend, '../dist'),
    emptyOutDir: true,
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'precarga-sin-conexion',
      apply: 'build',
      async writeBundle({ dir }, bundle) {
        const salida = resolve(dir ?? 'dist')
        const archivos = [...new Set([...Object.keys(bundle), 'favicon.svg'])].sort()
        const recursos = await Promise.all(archivos.map(async ruta => {
          const contenido = await readFile(resolve(salida, ruta))
          const huella = createHash('sha256').update(contenido).digest('base64')
          return { ruta, integridad: `sha256-${huella}` }
        }))
        const plantilla = await readFile(resolve(raizFrontend, 'public/sw.js'), 'utf8')
        const version = createHash('sha256').update(JSON.stringify(recursos)).update(plantilla).digest('hex')
        await writeFile(resolve(salida, 'sw.js'), plantilla.replace(
          '/* PRECARGA */ null', JSON.stringify({ version, recursos }),
        ))
      },
    },
  ],
})
