import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import simpleImportSort from "eslint-plugin-simple-import-sort";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
    "public/**",
  ]),
  {
    plugins: { "simple-import-sort": simpleImportSort },
    rules: {
      "no-console": "warn",
      "simple-import-sort/imports": [
        "warn",
        {
          groups: [
            [String.raw`^\u0000`],
            ["^react", String.raw`^@?\w`],
            ["^@/"],
            ["^src/"],
            [String.raw`^\.`],
          ],
        },
      ],
    },
  },
  eslintPluginPrettierRecommended,
]);

export default eslintConfig;
