import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite-plus'

// https://vite.dev/config/
export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },

  fmt: {
    semi: false,
    singleQuote: true,
    printWidth: 100,
    singleAttributePerLine: true,
    vueIndentScriptAndStyle: true,
    experimentalSortImports: {
      groups: [
        'type-import',
        ['value-builtin', 'value-external'],
        'type-internal',
        'value-internal',
        ['type-parent', 'type-sibling', 'type-index'],
        ['value-parent', 'value-sibling', 'value-index'],
        'unknown',
      ],
    },
    experimentalTailwindcss: {
      // "config": "./tailwind.config.js",
      // "stylesheet": "./src/main.css",
      attributes: ['class', 'className'],
      functions: ['clsx', 'cn'],
      preserveDuplicates: false,
      preserveWhitespace: false,
    },
  },
  lint: {
    options: { typeAware: true, typeCheck: true },
    plugins: [
      'eslint',
      'import',
      'node',
      'oxc',
      'promise',
      'typescript',
      'unicorn',
      'vitest',
      'vue',
    ],
    categories: {
      correctness: 'error',
      suspicious: 'warn',
      perf: 'warn',
    },
    rules: {
      'import/no-unassigned-import': 'off',
      'promise/no-callback-in-promise': 'off',
      'no-useless-concat': 'off',
      'import/no-named-as-default': 'off',
    },
  },
  plugins: [vue()],
})
