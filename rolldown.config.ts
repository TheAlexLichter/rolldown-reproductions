import { defineConfig } from "rolldown";

export default defineConfig({
    input: {
      test: './src/index.ts',
      test1: './src/index.ts',
    },
    output: {
      format: 'iife',
    }
});