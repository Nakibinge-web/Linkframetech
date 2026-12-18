import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "linkframetech",
    compatibilityDate: "2026-12-18",
    domains: ["linkframe.tech"],
    workersDev: false,
    assets: {
      notFoundHandling: "single-page-application",
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
