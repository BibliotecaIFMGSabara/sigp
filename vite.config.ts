import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // O GitHub Pages publica este projeto em /sigp/.
  // No Worker da Cloudflare, a aplicação continuará na raiz do domínio.
  base: process.env.GITHUB_ACTIONS ? "/sigp/" : "/",
  plugins: [react()],
});
