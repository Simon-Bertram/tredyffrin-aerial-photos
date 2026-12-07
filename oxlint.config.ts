import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import react from "ultracite/oxlint/react";
import astro from "ultracite/oxlint/astro";
import vitest from "ultracite/oxlint/vitest";
import playwright from "ultracite/oxlint/playwright";

export default defineConfig({
  env: core.env,
  extends: [core, react, astro, vitest, playwright],
  ignorePatterns: core.ignorePatterns,
});
