import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import promisePlugin from 'eslint-plugin-promise';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import noUnsafeRegexPlugin from 'eslint-plugin-no-unsafe-regex';
import newWithError from 'eslint-plugin-new-with-error';

// plugin ships pre-ESLint-4 function-style rules; shim getTokens for ESLint 10
const noUnsafeRegex = {
  rules: {
    'no-unsafe-regex': {
      create(context) {
        const legacy = Object.create(context);
        legacy.getTokens = (...args) => context.sourceCode.getTokens(...args);
        return noUnsafeRegexPlugin.rules['no-unsafe-regex'](legacy);
      },
    },
  },
};

export default [
  {
    ignores: ['node_modules/**', 'coverage/**', '**/*.js', '**/*.d.ts'],
  },
  js.configs.recommended,
  ...tsPlugin.configs['flat/recommended'],
  promisePlugin.configs['flat/recommended'],
  {
    plugins: {
      prettier: prettierPlugin,
      'no-unsafe-regex': noUnsafeRegex,
      'new-with-error': newWithError,
    },
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'max-len': [
        2,
        {
          code: 200,
          tabWidth: 2,
          ignoreComments: true,
          ignoreUrls: true,
        },
      ],
      indent: ['error', 2, { SwitchCase: 1, ignoredNodes: ['TemplateLiteral *', 'PropertyDefinition'] }],
      'linebreak-style': ['error', 'unix'],
      quotes: ['error', 'single'],
      semi: ['error', 'always'],
      'require-atomic-updates': 'off',
      'no-multi-spaces': ['error'],
      'array-callback-return': ['error'],
      'block-scoped-var': ['error'],
      curly: ['error'],
      'no-throw-literal': ['error'],
      'guard-for-in': ['error'],
      'no-extend-native': ['error'],
      eqeqeq: ['error', 'always'],
      'no-extra-boolean-cast': ['off'],
      'no-console': ['off'],
      'no-useless-escape': ['off'],
      'no-use-before-define': ['error', { functions: false, classes: false }],

      'handle-callback-err': ['error'],
      'global-require': ['error'],
      'callback-return': ['error'],
      'no-buffer-constructor': ['error'],
      'no-new-require': ['error'],

      'promise/no-promise-in-callback': 'off',

      'no-unsafe-regex/no-unsafe-regex': 2,

      'new-with-error/new-with-error': 2,

      '@typescript-eslint/no-explicit-any': ['off'],
      '@typescript-eslint/explicit-module-boundary-types': ['off'],
      '@typescript-eslint/no-this-alias': ['off'],
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '_',
          argsIgnorePattern: '_',
        },
      ],

      'prettier/prettier': 'error',
      'arrow-body-style': 'off',
      'prefer-arrow-callback': 'off',
    },
  },
  prettierConfig,
];
