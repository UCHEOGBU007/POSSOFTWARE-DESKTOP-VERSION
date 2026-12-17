import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import electron from "vite-plugin-electron";
import renderer from "vite-plugin-electron-renderer";
import path from "path";

function electronCspPlugin(policy: string): Plugin {
  return {
    name: "electron-content-security-policy",
    apply: "build",
    transformIndexHtml(html) {
      const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}" />`;
      const updatedHtml = html.replace(
        /<head(?:\s[^>]*)?>/i,
        (head) => `${head}\n    ${meta}`,
      );
      if (updatedHtml === html) {
        throw new Error("Could not add the Electron Content Security Policy.");
      }
      return updatedHtml;
    },
  };
}

function createContentSecurityPolicy(supabaseUrl: string, isDev: boolean) {
  const supabase = supabaseUrl ? new URL(supabaseUrl) : undefined;
  const supabaseSources = supabase
    ? [supabase.origin, `wss://${supabase.host}`]
    : [];
  const devSources = isDev ? ["ws://localhost:*"] : [];
  const scriptSources = isDev ? "'self' 'unsafe-inline'" : "'self'";

  return [
    "default-src 'self'",
    `script-src ${scriptSources}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${supabase?.origin ?? ""}`,
    "font-src 'self' data:",
    `connect-src 'self' ${[...supabaseSources, ...devSources].join(" ")}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const supabaseUrl = env.VITE_SUPABASE_URL ?? "";
  const supabaseKey =
    env.VITE_SUPABASE_PUBLISHABLE_KEY ?? env.VITE_SUPABASE_ANON_KEY ?? "";

  if (
    command === "build" &&
    (!supabaseUrl.startsWith("https://") ||
      !supabaseKey ||
      /your_supabase|placeholder|your_/i.test(`${supabaseUrl} ${supabaseKey}`))
  ) {
    throw new Error(
      "Production builds require a valid HTTPS VITE_SUPABASE_URL and publishable/anon key.",
    );
  }

  const contentSecurityPolicy = createContentSecurityPolicy(
    supabaseUrl,
    command === "serve",
  );

  return {
    base: "./",
    plugins: [
      react(),
      tailwindcss(),
      ...(command === "build"
        ? [electronCspPlugin(contentSecurityPolicy)]
        : []),
      electron([
        {
          entry: "desktop/main.ts",
          onstart(args) {
            args.reload();
          },
          vite: {
            build: {
              sourcemap: true,
              minify: false,
              outDir: "desktop/dist",
              rolldownOptions: {
                external: ["electron"],
                output: {
                  format: "es",
                },
              },
            },
          },
        },
        {
          entry: "desktop/preload.mts",
          onstart(args) {
            args.reload();
          },
          vite: {
            build: {
              sourcemap: "inline",
              minify: false,
              outDir: "desktop/dist",
              lib: {
                formats: ["cjs"],
                fileName: () => "preload.cjs",
              },
              rolldownOptions: {
                external: ["electron"],
                output: {
                  format: "cjs",
                },
              },
            },
          },
        },
      ]),
      renderer(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(process.cwd(), "./src"),
      },
    },
    optimizeDeps: {
      exclude: ["lucide-react"],
    },
    server: {
      headers: {
        "Content-Security-Policy": contentSecurityPolicy,
      },
    },
    clearScreen: false,
  };
});
