import { defineConfig } from '@playwright/test';

const port = 4180;

// Runs against the production build in the local Workers runtime, so run `pnpm build` first.
export default defineConfig({
	testDir: 'tests',
	fullyParallel: true,
	workers: 4,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	use: { baseURL: `http://localhost:${port}` },
	webServer: {
		command: `wrangler dev --port ${port}`,
		url: `http://localhost:${port}`,
		reuseExistingServer: false
	}
});
