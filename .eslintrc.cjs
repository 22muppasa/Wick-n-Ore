module.exports = {
  root: true,
  env: { browser: true, es2022: true },
  extends: ["eslint:recommended", "plugin:react-hooks/recommended"],
  parserOptions: { ecmaVersion: "latest", sourceType: "module", ecmaFeatures: { jsx: true } },
  plugins: ["react", "react-refresh"],
  ignorePatterns: ["dist/**"],
  rules: { "react/jsx-uses-vars": "error", "react/jsx-no-target-blank": "error" },
};
