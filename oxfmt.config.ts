import { defineConfig } from 'oxfmt'
import ultracite from 'ultracite/oxfmt'

const projectIgnores = ['**/test-results', '**/playwright-report']

export default defineConfig({
	...ultracite,
	astro: true,
	useTabs: true,
	singleQuote: true,
	semi: false,
	ignorePatterns: [...ultracite.ignorePatterns, ...projectIgnores],
})
