import js from "@eslint/js";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier";

export const baseConfig = [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  eslintConfigPrettier,
 {
    ignores: [
      'dist/',
      'node_modules/',
      '.angular/',
      'eslint.config.mjs'
    ]
  }
];
