import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const previewMode = process.env.BASE44_PREVIEW_MODE === '1'
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN

// The preview proxy forwards requests to the container, so the dev server must
// listen on every interface.
//
// Inside the sandbox the proxy reaches us as `<port>-<sandbox id>.<sandbox domain>`,
// and the sandbox id changes whenever the environment is recreated, so we allow the
// whole domain wildcard. This only applies in preview mode: a plain `npm run dev`
// keeps Vite's default allowlist.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    ...(previewMode && sandboxHostDomain ? { allowedHosts: [`.${sandboxHostDomain}`] } : {}),
  },
})
