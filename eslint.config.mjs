import obsidianmd from "eslint-plugin-obsidianmd";
import tseslint from "typescript-eslint";

// Lints the plugin the way the community directory does. The important bit is
// tsconfig.lint.json: it drops @types/node, so Node globals such as `Buffer`
// resolve to nothing and show up as unsafe — which is exactly what the review
// environment reports. Build and type-check still use the normal tsconfig.
export default [
  ...tseslint.configs.recommendedTypeChecked,
  ...obsidianmd.configs.recommended,
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.lint.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
];