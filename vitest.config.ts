import { defineConfig } from 'vitest/config';
import { fileURLToPath, URL } from 'node:url';
export default defineConfig({
  resolve: {
    alias: {
      'virtual:atlas-account': fileURLToPath(
        new URL('./src/capabilities/GuestExtension.tsx', import.meta.url),
      ),
      '@features': fileURLToPath(new URL('./src/features', import.meta.url)),
      '@lib': fileURLToPath(new URL('./src/lib', import.meta.url)),
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
    // 15s (was the 5s default): the catalogue is 6,792 places /
    // 2,535 items since the v0333-data import, and tests that build
    // the full DB and render the Journal over it take ~6s under
    // suite contention — over the 5s default. The timeout is a hang
    // guard, not a behavioural assertion; no test's assertions change.
    testTimeout: 15000,
  },
});
