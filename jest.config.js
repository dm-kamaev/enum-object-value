/** @type {import('ts-jest/dist/types').InitialOptionsTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  // test the TypeScript source, not a stale compiled index.js
  moduleFileExtensions: ['ts', 'tsx', 'mjs', 'cjs', 'js', 'jsx', 'json', 'node'],
  // only run the TypeScript specs; tsc also emits .js copies next to them
  testMatch: ['**/test/**/*.spec.ts'],
  transformIgnorePatterns: ['^.+\\.js$'],
  // modulePathIgnorePatterns: ['ptm'],

  bail: 1,
  verbose: true,
  testPathIgnorePatterns: ['dist'],
  coveragePathIgnorePatterns: ['test/client'],
  // automock: false,
  // setupFilesAfterEnv: ['./test/jest-setup.ts'],
  coverageReporters: ['json-summary', 'json-summary', 'text', 'lcov']
};
