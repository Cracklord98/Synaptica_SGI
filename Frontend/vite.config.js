import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  build: {
    outDir: "dist",
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@components": path.resolve("./src/components"),
      "@api": path.resolve("./src/api"),
      "@hooks": path.resolve("./src/hooks"),
      "@context": path.resolve("./src/context"),
      "@providers": path.resolve("./src/providers"),
      "@styles": path.resolve("./src/styles"),
      "@utils": path.resolve("./src/utils"),
      "@pages": path.resolve("./src/pages"),
      "@assets": path.resolve("./src/assets"),
      "@images": "/server/public/images",
    },
  },
});
