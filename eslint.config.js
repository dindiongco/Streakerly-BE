import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import perfectionist from "eslint-plugin-perfectionist";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
    eslint.configs.recommended,
    ...tseslint.configs.recommended,
    perfectionist.configs["recommended-natural"],
    eslintConfigPrettier,
    {
    rules: {
        "perfectionist/sort-imports": [
        "error",
        { order: "asc", type: "natural" },
        ],
        "perfectionist/sort-objects": [
        "error",
        { order: "asc", type: "natural" },
        ],
    },
    },
    {
    ignores: ["node_modules/", "dist/**"],
    },
);