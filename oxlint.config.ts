import { defineConfig } from 'oxlint'
import astro from 'ultracite/oxlint/astro'
import core from 'ultracite/oxlint/core'
import playwright from 'ultracite/oxlint/playwright'
import react from 'ultracite/oxlint/react'
import vitest from 'ultracite/oxlint/vitest'

const projectIgnores = ['**/test-results', '**/playwright-report']

export default defineConfig({
	env: core.env,
	extends: [core, react, astro, vitest, playwright],
	ignorePatterns: [...core.ignorePatterns, ...projectIgnores],
})
