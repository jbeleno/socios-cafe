import astro from 'eslint-plugin-astro';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['dist', '.astro', '.vercel', 'coverage', 'playwright-report', 'test-results']),
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  astro.configs.recommended,
  {
    rules: {
      eqeqeq: 'error',
      'no-console': 'error',
      'max-lines': ['error', { max: 200, skipBlankLines: true }],
    },
  },
  {
    // El dominio no conoce ni la interfaz ni dónde se guardan las cosas
    files: ['src/domain/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['../*', 'astro*', 'preact*', 'nanostores', '@nanostores/*'] }] },
      ],
    },
  },
  {
    files: ['src/stores/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['../components/*', '../lib/*', 'astro*', 'preact*'] }] },
      ],
    },
  },
);
