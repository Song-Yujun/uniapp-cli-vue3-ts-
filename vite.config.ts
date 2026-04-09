import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [uni()],
  server: {
    port: 5174,
    proxy: {
      "/uap": {
				target: "http://222.222.222.131:9380", // uap连接测试环境不变
				changeOrigin: true,
			},
      "/bms": {
        target: "http://222.222.222.193:9403",
        changeOrigin: true,
      },
      "/fc": {
        target: "http://222.222.222.193:9399",
        changeOrigin: true,
      },
    }
  }
});
