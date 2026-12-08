import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    files: ["src/**/*.{js,jsx}"],
    languageOptions: {
      globals: { document: "readonly" },
    },
    rules: {
      "no-use-before-define": ["error", { functions: false, classes: false }],
    },
  },
];
