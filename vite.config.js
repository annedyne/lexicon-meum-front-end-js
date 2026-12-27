// noinspection JSUnresolvedReference

import { defineConfig, loadEnv } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Get `__dirname` in ESM (since it's not available natively)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
    // The empty prefix also loads non-VITE_ variables. API_PROXY_TARGET is read only here, never in the browser.
    const environmentVariables = loadEnv(mode, process.cwd(), "");
    const apiProxyTarget = environmentVariables.API_PROXY_TARGET || "http://localhost:8085";

    return {
        resolve: {
            alias: {
                "@src": path.resolve(__dirname, "./src"),
                "@detail": path.resolve(__dirname, "./src/detail"),
                "@detail-core": path.resolve(__dirname, "./src/detail/_internal"),
                "@search": path.resolve(__dirname, "./src/search"),
                "@api": path.resolve(__dirname, "./src/api"),
                "@utilities": path.resolve(__dirname, "./src/utilities"),
                "@services": path.resolve(__dirname, "./src/services"),
            },
        },
        server: {
            // Forward API calls to the backend, as nginx does in production, so the page and API share
            // one origin and need no CORS allowance (also when the page is opened from another device).
            proxy: {
                "/api": {
                    target: apiProxyTarget,
                    // The proxied request arrives with the target's Host, so the browser's Origin would make
                    // Spring treat it as cross-origin and reject it. Drop it.
                    configure: (proxy) => {
                        proxy.on("proxyReq", (proxyRequest) => proxyRequest.removeHeader("origin"));
                    },
                },
            },
        },
        test: {
            globals: true,
            environment: "jsdom",
            clearMocks: true,
            mockReset: true,
            restoreMocks: true,
        },
    };
});
