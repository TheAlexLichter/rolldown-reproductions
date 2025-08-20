import type { RolldownOptions } from 'rolldown'
import rollupReplacePlugin from '@rollup/plugin-replace'
import { replacePlugin } from 'rolldown/experimental'
const config: RolldownOptions = {
  input: './src/index.ts',
  plugins: [
    replacePlugin({
      __rolldown: '0'
    }),
    rollupReplacePlugin({
      __rollup: '1',
      preventAssignment: true
    })
  ]
}

export default config