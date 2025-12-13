import { defineConfig } from "rolldown";

export default defineConfig({
  input: "src/index.ts",
  transform: {
    target: 'chrome64'
  }
});
