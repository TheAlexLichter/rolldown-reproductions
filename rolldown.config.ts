import { defineConfig } from "rolldown";

export default defineConfig({
  input: "src/index.ts",
  output: {
    minify: 'dce-only'
  },
  transform: {
    target: 'chrome64',
  }
});
