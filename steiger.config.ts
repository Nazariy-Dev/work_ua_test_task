import { defineConfig } from 'steiger'
import fsd from '@feature-sliced/steiger-plugin'

export default defineConfig([
  ...fsd.configs.recommended,
  {
    // Next.js reserves app/ and pages/, so the FSD layers are prefixed with an underscore.
    files: ['./src/_app/**', './src/_pages/**'],
    rules: { 'fsd/typo-in-layer-name': 'off' },
  },
  {
    // Providers is the conventional app-layer segment in the FSD Next.js guide.
    files: ['./src/_app/**'],
    rules: { 'fsd/segments-by-purpose': 'off' },
  },
  {
    // The slice layout in CLAUDE.md is deliberate; several slices have a single consumer for now.
    rules: { 'fsd/insignificant-slice': 'off' },
  },
])
