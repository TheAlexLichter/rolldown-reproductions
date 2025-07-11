import { Plugin } from "rolldown";
import { and, id, moduleType, query } from '@rolldown/pluginutils';

// Build a filter expression
const filterExpr = and(
  id(/\.ts$/),
  moduleType('ts'),
  query('foo', true)
);

// Usage in a plugin to define a hook filter
const myPlugin: Plugin = {
 transform: {
    filter: filterExpr, // This should not throw an error
    handler(code, id, options) {
      // Your code here
    },
  },
}

