# Rolldown replace plugin

The following code shows that the rolldown replace plugin doesn't work at the moment

Repro:

1. Clone & install dependencies
2. Run the build script via `pnpm build`
3. See dist/index.js

Expected output:

`console.log(1, 0);`

Actual:

`console.log(1, __rolldown);`