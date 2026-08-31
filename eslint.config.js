import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: [
      "dist/**/*",
      "coverage/**/*",
      "docs/**/*",
      "node_modules/**/*"
    ]
  },
  js.configs.recommended,
  {
    files: ["src/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest // 🌟 Добавляет глобальные переменные Jest (test, expect, describe)
      }
    },
    rules: {
      "no-unused-vars": "warn",
      "no-console": "off"
    }
  }
];

