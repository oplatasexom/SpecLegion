import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import boundaries from "eslint-plugin-boundaries";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    plugins: { boundaries },
    settings: {
      "boundaries/include": ["src/**/*"],
      "boundaries/elements": [
        { type: "app", pattern: "src/app/**" },
        { type: "widgets", pattern: "src/widgets/*" },
        { type: "features", pattern: "src/features/*" },
        { type: "entities", pattern: "src/entities/*" },
        { type: "shared", pattern: "src/shared/**" },
      ],
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          policies: [
            {
              from: [{ element: { type: "app" } }],
              allow: [
                { element: { type: "widgets" } },
                { element: { type: "features" } },
                { element: { type: "entities" } },
                { element: { type: "shared" } },
              ],
            },
            {
              from: [{ element: { type: "widgets" } }],
              allow: [
                { element: { type: "widgets" } },
                { element: { type: "features" } },
                { element: { type: "entities" } },
                { element: { type: "shared" } },
              ],
            },
            {
              from: [{ element: { type: "features" } }],
              allow: [
                { element: { type: "entities" } },
                { element: { type: "shared" } },
              ],
            },
            {
              from: [{ element: { type: "entities" } }],
              allow: [
                { element: { type: "entities" } },
                { element: { type: "shared" } },
              ],
            },
            {
              from: [{ element: { type: "shared" } }],
              allow: [{ element: { type: "shared" } }],
            },
          ],
        },
      ],
    },
  },

  {
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },

  {
    files: ["src/app/opengraph-image.tsx"],
    rules: { "@next/next/no-img-element": "off" },
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "design-assets/**",
    "src/shared/api/generated/**",
  ]),
]);

export default eslintConfig;
