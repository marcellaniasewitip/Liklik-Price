module.exports = {
  // Use the root directory package.json as the source of truth
  root: true, 
  // Environments where the code runs
  env: { 
    browser: true, 
    es2020: true 
  },
  // Base configuration and plugins
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
  ],
  // Parser to understand TypeScript files
  parser: '@typescript-eslint/parser',
  // Plugins used
  plugins: ['react', '@typescript-eslint'],
  // Rules specific to TypeScript and React
  rules: {
    // Allows you to omit 'import React from "react"' in modern React (Vite handles it)
    'react/react-in-jsx-scope': 'off', 
    // Turns off the error that requires PropTypes (we use TypeScript instead)
    'react/prop-types': 'off', 
    // Suppresses the need for explicit type returns if they are inferred
    '@typescript-eslint/explicit-module-boundary-types': 'off', 
    // Fixes the error regarding missing 'id' on form elements (recommended for accessibility)
    'jsx-a11y/label-has-associated-control': 'off',
    
    // Custom rules (e.g., using double quotes for strings)
    'quotes': ['error', 'single'],
  },
  settings: {
    // Tells ESLint which version of React you are using
    react: {
      version: 'detect',
    },
  },
};