// Live tests: real requests to ResetData, using the key in .env.
// Run with `npm run test:live`. `npm test` never runs these.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/live/**/*.test.js'],
    environment: 'node',
    testTimeout: 60000,
    passWithNoTests: true,
  },
});
