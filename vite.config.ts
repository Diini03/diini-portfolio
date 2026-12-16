import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    // Same as the vercel.json rewrite: /<name>.pdf is the CV uploaded in the admin.
    // public/resume.pdf (the built-in file) is excluded.
    proxy: {
      "^/(?!resume\\.pdf)[^/]+\\.pdf$": {
        target: "https://zuhxjffbrtqkkqpzhhpo.supabase.co",
        changeOrigin: true,
        rewrite: (p) => `/storage/v1/object/public/content/cv${p}`,
      },
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
