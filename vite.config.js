import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    manifest: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "vendor-react",
              test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/
            },
            {
              name: "vendor-supabase",
              test: /node_modules[\\/]@supabase[\\/]/
            },
            {
              name: "vendor-motion",
              test: /node_modules[\\/](framer-motion|motion|motion-dom|motion-utils|gsap)[\\/]/
            },
            {
              name: "vendor-graphics",
              test: /node_modules[\\/](ogl|three)[\\/]/
            },
            {
              name: "vendor-icons",
              test: /node_modules[\\/](lucide-react|react-icons)[\\/]/
            }
          ]
        }
      }
    }
  }
});
