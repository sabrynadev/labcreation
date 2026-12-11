import js from '@eslint/js'
import globals from 'globals'
import hooks from 'eslint-plugin-react-hooks'
import refresh from 'eslint-plugin-react-refresh'
import react from 'eslint-plugin-react'

export default [
  { ignores: ['dist/**', 'node_modules/**', 'test-results/**', 'playwright-report/**'] },
  js.configs.recommended,
  { files: ['**/*.{js,jsx}'], languageOptions: { ecmaVersion: 'latest', sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } }, rules: { 'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]', argsIgnorePattern: '^_' }] } },
  { files: ['src/**/*.{js,jsx}'], languageOptions: { globals: globals.browser }, plugins: { react, 'react-hooks': hooks, 'react-refresh': refresh }, rules: { 'react/jsx-uses-vars': 'error', ...hooks.configs.recommended.rules, 'react-refresh/only-export-components': 'warn' } },
  { files: ['tests/**/*.js'], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
  { files: ['*.config.js', 'scripts/**/*.js'], languageOptions: { globals: globals.node } },
]
