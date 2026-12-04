import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

import { commonVitestConfig } from './vitest.common.config.ts';

/**
 * browser is for webkit via docker script test:webkit
 */
const allowedBrowsers = ['chromium', 'firefox', 'webkit'] as const;
type Browser = typeof allowedBrowsers[number];
const browser : Browser | undefined =  allowedBrowsers.includes(process.env.BROWSER as Browser)
? (process.env.BROWSER as Browser)
: undefined;

export default defineConfig({
  test: {
    ...commonVitestConfig,
    setupFiles: './vitest.integration.setup.ts',
    pool: 'browser',
    browser: {
      enabled: true, 
      provider: playwright(),
      instances: browser 
      ? [{ browser }] 
      : [
        { browser: 'chromium' },
        { browser: 'firefox' }
      ]
    },
    include:[
      'test/integration/**/*.integration.test.tsx'
    ],
    exclude:[
      'test/unit/**/*.unit.test.ts',
      'test/accessibility/**/*.a11y.test.tsx'
    ],
    /* default */
    environment: 'node',
    env: {
      VITEST_DISABLE_TELEMETRY: 'true'
    }
  },
  logLevel: 'warn'
});   