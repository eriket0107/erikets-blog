import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";

const ignoredUnknownClasses = [
  "^animate-fade-in(-fast|-slow)?$",
  "^animate-(waving|progress|shine)$",
  "^animate-(filter-enter|card-enter|reveal-down)$",
  "^text-gradient$",
  "^border-gradient$",
  "^hover:border-bottom-gradient$",
  "^bg-blur$",
  "^screen-layout$",
  "^header$",
  "^lucide$",
  "^code-block$",
  "^not-prose$",
  "^prose(-lg)?$",
  "^dark:prose-invert$",
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: {
      "better-tailwindcss": betterTailwindcss,
    },
    rules: {
      ...betterTailwindcss.configs["recommended-warn"].rules,
      // Prettier handles line wrapping and formatting; avoid formatter/linter conflicts
      "better-tailwindcss/enforce-consistent-line-wrapping": "off",
      "better-tailwindcss/no-unknown-classes": [
        "warn",
        {
          ignore: ignoredUnknownClasses,
        },
      ],
    },
    settings: {
      "better-tailwindcss": {
        entryPoint: "src/app/globals.css",
        detectComponentClasses: true,
      },
    },
  },
  {
    files: ["**/*.test.{ts,tsx}"],
    rules: {
      "better-tailwindcss/no-unknown-classes": [
        "warn",
        {
          ignore: [
            ...ignoredUnknownClasses,
            "^custom-class$",
            "^extra-class$",
            "^custom-shadow$",
          ],
        },
      ],
    },
  },
  {
    rules: {
      // Allow unescaped entities in JSX for better readability
      "react/no-unescaped-entities": "off",
      // Allow unused vars with underscore prefix
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" },
      ],
      // Allow setState in effects for specific patterns
      "react-hooks/set-state-in-effect": "warn",
      // Allow incompatible libraries with warning
      "react-hooks/incompatible-library": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Additional ignores:
    "node_modules/**",
    "coverage/**",
    "dist/**",
  ]),
]);

export default eslintConfig;
