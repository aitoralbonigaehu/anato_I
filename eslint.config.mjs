import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  globalIgnores([
    ".next/**",
    "node_modules/**",
    "_source-review/**",
    "_legacy/**",
    "public/med1-anatomia/**", // Standalone course bundle and data from MED1.
  ]),
]);
