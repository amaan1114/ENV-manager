import { config } from "@repo/eslint-config/base";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    files: ["**/*.ts"],
    // The shared Babel parser doesn't understand types, and these two rules
    // misfire on them. tsc covers both (see noUnused* in tsconfig.json).
    rules: {
      "no-undef": "off",
      "no-unused-vars": "off",
    },
  },
];
